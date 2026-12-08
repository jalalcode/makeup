#!/usr/bin/env python3
"""Turn a story.json (from timeline.py) into a HyperFrames project.

    python3 tools/video/hf_build.py <story.json> <outdir> [--gsap gsap.min.js] [--base video/<id>]

Writes <outdir>/index.html (one composition: DOM built statically, timing
via data-start/data-duration clips + a paused GSAP timeline), plus fonts,
images, gsap and the voice track if present. Render with:

    cd <outdir> && npx hyperframes render -o lesson.mp4
"""
import html, json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
E = html.escape
R = lambda x: round(float(x), 3)


def css():
    src = open(os.path.join(HERE, 'stage.html'), encoding='utf-8').read()
    c = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
    c = c.replace('url(fonts/', 'url(assets/fonts/')
    return c + """
.clip{position:absolute;inset:0}
.scene{opacity:0}
.scene .w,.scene .sub,.scene .item,.scene .banner,.scene .img,.scene [data-p]{opacity:0}
#caption .grp{position:absolute;bottom:56px;left:0;right:0;display:flex;justify-content:center;top:auto}
#full{opacity:1}
.fullc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;text-align:center;opacity:0}
.fullc .logo{width:220px;height:220px}
.fullc .t1{font-size:84px;font-weight:700;color:var(--accent)}
.fullc .t2{font-size:40px;color:var(--muted)}
.fullc .t3{font-size:52px;font-weight:700}
"""


class Img:
    def __init__(self, out):
        self.out, self.map = out, {}

    def __call__(self, src, base):
        p = os.path.normpath(os.path.join(base, src))
        if p not in self.map:
            name = os.path.basename(p)
            shutil.copy(p, os.path.join(self.out, 'assets', 'img', name))
            self.map[p] = 'assets/img/' + name
        return self.map[p]


def img_box(v, img, base, ident):
    fr = []
    if v.get('crop'):
        c = v['crop']; s = c.get('scale', 1)
        fr.append(f'<div class="crop" style="width:{c["w"]*s}px;height:{c["h"]*s}px">'
                  f'<img src="{img(c["src"], base)}" style="width:{c["iw"]*s}px;left:{-c["x"]*s}px;top:{-c["y"]*s}px"></div>')
    else:
        mh = f' style="max-height:{v["maxh"]}px"' if v.get('maxh') else ''
        fr.append(f'<img src="{img(v["src"], base)}"{mh}>')
    if v.get('tag'): fr.append(f'<div class="tag">{E(v["tag"])}</div>')
    if v.get('demo'): fr.append('<div class="demo-label">رسم توضيحي</div>')
    return f'<div class="frame">{"".join(fr)}</div>'


def main(story_path, out, gsap, spec_base=None):
    st = json.load(open(story_path, encoding='utf-8'))
    base = os.path.dirname(os.path.abspath(story_path))
    spec_base = spec_base or base
    for d in ('assets/fonts', 'assets/img'):
        os.makedirs(os.path.join(out, d), exist_ok=True)
    for f in ('ReadexPro-Medium.ttf', 'ReadexPro-Bold.ttf'):
        shutil.copy(os.path.join(HERE, 'fonts', f), os.path.join(out, 'assets/fonts', f))
    shutil.copy(gsap, os.path.join(out, 'assets/gsap.min.js'))
    img = Img(out)
    D = R(st['duration'])
    tw = []          # GSAP calls (strings)
    body = []

    def clip(cls, ident, a, b, inner, extra=''):
        return (f'<div id="{ident}" class="clip {cls}" data-start="{R(a)}" '
                f'data-duration="{R(b - a)}"{extra}>{inner}</div>')

    def show(sel, at, dy=30, dur=0.45):
        tw.append(f'tl.fromTo("{sel}",{{opacity:0,y:{dy}}},{{opacity:1,y:0,duration:{dur},ease:"power3.out"}},{R(at)});')

    # ---- scenes
    for i, sc in enumerate(st['scenes']):
        sid = f'sc{i}'; a, b = sc['start'], sc['end']
        col = []
        if sc.get('heading'):
            ws = sc['heading'].split(' ')
            col.append('<h1>' + ' '.join(f'<span class="w" id="{sid}h{k}">{E(w)}</span>' for k, w in enumerate(ws)) + '</h1>')
            for k in range(len(ws)): show(f'#{sid}h{k}', a + k * 0.12, 20, 0.4)
        if sc.get('sub'):
            col.append(f'<div class="sub" id="{sid}s">{E(sc["sub"])}</div>'); show(f'#{sid}s', a + 0.5, 30, 0.5)
        for k, it in enumerate(sc.get('items', [])):
            col.append(f'<div class="item" id="{sid}i{k}"><span class="n">{E(it.get("n", "•"))}</span><span>{E(it["text"])}</span></div>')
            show(f'#{sid}i{k}', it['at'])
        if sc.get('banner'):
            col.append(f'<div class="banner" id="{sid}b">{E(sc["banner"]["text"])}</div>'); show(f'#{sid}b', sc['banner']['at'], 30, 0.5)
        parts = [f'<div class="col">{"".join(col)}</div>']
        if sc.get('image'):
            v = sc['image']; fl = f' style="flex:{v["flex"]}"' if v.get('flex') else ''
            parts.append(f'<div class="img" id="{sid}m"{fl}>{img_box(v, img, spec_base, sid)}</div>')
            at = v.get('at', a + 0.3)
            tw.append(f'tl.fromTo("#{sid}m",{{opacity:0,scale:0.94}},{{opacity:1,scale:1,duration:0.6,ease:"power3.out"}},{R(at)});')
            tw.append(f'tl.to("#{sid}m",{{scale:1.02,duration:{R(max(0.1, b - at - 0.6))},ease:"none"}},{R(at + 0.6)});')
        if sc.get('pair'):
            cells = []
            for k, v in enumerate(sc['pair']):
                cells.append(f'<div data-p="{k}" id="{sid}p{k}">{img_box(v, img, spec_base, sid)}<div class="cap">{E(v.get("cap", ""))}</div></div>')
                show(f'#{sid}p{k}', v['at'], 40, 0.6)
            parts.append(f'<div class="img"><div class="pair">{"".join(cells)}</div></div>')
        if sc.get('image_first'): parts.reverse()
        body.append(clip('scene', sid, a, b, ''.join(parts), ' style="display:flex"'))
        tw.append(f'tl.fromTo("#{sid}",{{opacity:0}},{{opacity:1,duration:0.4}},{R(a)});')
        tw.append(f'tl.to("#{sid}",{{opacity:0,duration:0.35}},{R(b - 0.35)});')
    stage = ''.join(body)

    # ---- captions: one clip per word-group, word colours via tl.set
    caps = []; n = st.get('caption_words', 7); g = 0
    for li, ln in enumerate(st['lines']):
        ws = ln['words']
        groups = list(range(0, len(ws), n))
        for gi, k in enumerate(groups):
            a = ln['start'] if gi == 0 else ws[k]['s'] - 0.05
            b = (ws[groups[gi + 1]]['s'] - 0.05) if gi + 1 < len(groups) else ln['end'] + 0.15
            spans = []
            for j, w in enumerate(ws[k:k + n]):
                wid = f'w{g}_{j}'
                spans.append(f'<span class="w" id="{wid}">{E(w["w"])}</span>')
                tw.append(f'tl.set("#{wid}",{{color:"#ffd1e1"}},{R(w["s"])});')
                tw.append(f'tl.set("#{wid}",{{color:"#ffffff"}},{R(w["e"])});')
            caps.append(clip('grp', f'g{g}', a, b, f'<div class="box">{" ".join(spans)}</div>'))
            g += 1

    # ---- intro / outro
    full = []
    for part in (st.get('intro'), st.get('outro')):
        if not part: continue
        fid = part['kind']; a, b = part['start'], part['end']
        inner = '<svg class="logo" id="%slogo" viewBox="0 0 100 100"><use href="#logo"/></svg>' % fid
        inner += ''.join(f'<div class="t{k + 1}">{E(l)}</div>' for k, l in enumerate(part['lines']))
        full.append(clip('fullc', fid, a, b, inner))
        tw.append(f'tl.fromTo("#{fid}",{{opacity:0}},{{opacity:1,duration:0.8}},{R(a)});')
        tw.append(f'tl.to("#{fid}",{{opacity:0,duration:0.5}},{R(b - 0.5)});')
        tw.append(f'tl.fromTo("#{fid}logo",{{scale:0.8,rotation:-20}},{{scale:1,rotation:0,duration:0.8,ease:"power3.out"}},{R(a)});')
    # hide chrome during intro/outro
    ia = st['intro']['end'] if st.get('intro') else 0
    ob = st['outro']['start'] if st.get('outro') else D
    chrome = (f'<div id="chrome" class="clip" style="inset:auto;top:36px;right:60px;left:60px" data-start="{R(ia)}" data-duration="{R(ob - ia)}">'
              f'<div class="badge">{E(st["badge"])}</div><div class="brand"><svg width="44" height="44" viewBox="0 0 100 100"><use href="#logo"/></svg>'
              f'<span>{E(st["brand"])}</span></div></div>')

    audio = ''
    voice = os.path.join(base, 'voice.wav')
    if st.get('voiced') and os.path.exists(voice):
        shutil.copy(voice, os.path.join(out, 'assets/voice.wav'))
        audio = f'<audio id="voice" src="assets/voice.wav" data-start="0" data-duration="{D}"></audio>'

    logo = open(os.path.join(HERE, 'stage.html'), encoding='utf-8').read()
    logo = re.search(r'<svg width="0".*?</svg>', logo, re.S).group(0)
    doc = f'''<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>{css()}</style>
<script src="assets/gsap.min.js"></script></head>
<body>
<div id="root" data-composition-id="root" data-width="1920" data-height="1080" data-fps="25" data-duration="{D}">
{chrome}
<div id="stage">{stage}</div>
<div id="caption">{''.join(caps)}</div>
<div id="full">{''.join(full)}</div>
{audio}
{logo}
<script>
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(tw)}
tl.set({{}}, {{}}, {D});
window.__timelines = window.__timelines || {{}};
window.__timelines["root"] = tl;
</script>
</div>
</body></html>
'''
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(doc)
    print(f'{out}/index.html: {len(st["scenes"])} scenes, {g} caption groups, {len(tw)} tweens, {D}s')


if __name__ == '__main__':
    args = sys.argv[1:]
    gsap = 'node_modules/gsap/dist/gsap.min.js'
    if '--gsap' in args:
        k = args.index('--gsap'); gsap = args[k + 1]; del args[k:k + 2]
    base = None
    if '--base' in args:
        k = args.index('--base'); base = args[k + 1]; del args[k:k + 2]
    main(args[0], args[1], gsap, base)
