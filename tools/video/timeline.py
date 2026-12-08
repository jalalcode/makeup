"""Build the timeline (story.json) and the narration track for one lesson video.

usage: python3 tools/video/timeline.py video/<id>/<lang>.json <build-dir>

Lines come from the lesson's script rows (one line per sentence). If
video/<id>/audio/<lang>/s<scene>_<n>.wav exists, its duration times the line;
otherwise the line is timed at WPM words a minute and the track stays silent
(a draft to check the visuals).
"""
import json, re, subprocess, sys
from pathlib import Path

WPM, LINE_GAP, SCENE_GAP = 130, 0.35, 0.7
ROOT = Path(__file__).resolve().parents[2]


def lines_of(text):
    return [x.strip() for x in re.split(r'(?<=[.؟!])\s+', text) if x.strip()]


def dur(wav):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)],
                         capture_output=True, text=True, check=True).stdout
    return float(out)


def words_of(text, start, d):
    toks = text.split(); total = sum(len(t) + 1 for t in toks); t, ws = start, []
    for tok in toks:
        w = d * (len(tok) + 1) / total; ws.append({"w": tok, "s": round(t, 3), "e": round(t + w, 3)}); t += w
    return ws


def main(spec_path, build):
    spec_path = Path(spec_path); build = Path(build); build.mkdir(parents=True, exist_ok=True)
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    rows = [r for r in json.loads((ROOT / spec["source"]).read_text(encoding="utf-8"))[1:] if r[0] == spec["lesson"]]
    audio_dir = spec_path.parent / "audio" / spec["lang"]
    t = spec["intro"]["dur"]; story_lines, clips, scenes, silent = [], [], [], 0
    for i, (row, sc) in enumerate(zip(rows, spec["scenes"]), 1):
        start, marks = t, {}
        for n, text in enumerate(lines_of(row[4])):
            wav = audio_dir / f"s{i}_{n}.wav"
            if wav.exists():
                d = dur(wav); clips.append((t, wav))
            else:
                d = len(text.split()) / WPM * 60; silent += 1
            marks[f"b{n}"], marks[f"e{n}"] = t, t + d
            story_lines.append({"start": round(t, 3), "end": round(t + d, 3), "text": text, "words": words_of(text, t, d)})
            t += d + LINE_GAP
        end = t + SCENE_GAP - LINE_GAP
        res = lambda a: start + 0.3 if a is None else (marks[a] if isinstance(a, str) else start + a)
        sc = json.loads(json.dumps(sc))
        for key in ("items", "pair"):
            for it in sc.get(key, []): it["at"] = res(it.get("at"))
        for key in ("image", "banner"):
            if key in sc: sc[key]["at"] = res(sc[key].get("at"))
        sc.update(start=round(start, 3), end=round(end, 3)); scenes.append(sc); t = end
    intro = {"kind": "intro", "start": 0, "end": spec["intro"]["dur"], "lines": spec["intro"]["lines"]}
    outro = {"kind": "outro", "start": round(t, 3), "end": round(t + spec["outro"]["dur"], 3), "lines": spec["outro"]["lines"]}
    total = outro["end"]
    story = {"badge": spec["badge"], "brand": spec["brand"], "caption_words": 7, "duration": total,
             "intro": intro, "outro": outro, "scenes": scenes, "lines": story_lines}
    (build / "story.json").write_text(json.dumps(story, ensure_ascii=False), encoding="utf-8")
    # narration track: each clip placed at its line start, silence elsewhere
    args = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-t", f"{total:.3f}", "-i", "anullsrc=r=44100:cl=mono"]
    for _, wav in clips: args += ["-i", str(wav)]
    filt = "".join(f"[{k+1}:a]aresample=44100,aformat=channel_layouts=mono,adelay={int(st*1000)}[a{k}];" for k, (st, _) in enumerate(clips))
    filt += "[0:a]" + "".join(f"[a{k}]" for k in range(len(clips))) + f"amix=inputs={len(clips)+1}:normalize=0[out]"
    args += ["-filter_complex", filt, "-map", "[out]", "-t", f"{total:.3f}", str(build / "voice.wav")]
    subprocess.run(args, check=True)
    print(f"{len(scenes)} scenes, {len(story_lines)} lines, {total:.1f}s, {silent} lines without audio (estimated timing)")


if __name__ == "__main__":
    main(*sys.argv[1:3])
