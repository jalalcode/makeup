#!/usr/bin/env bash
# usage: tools/video/make_video.sh <lesson-id> <lang> [build-dir]   (run from the repo root)
set -euo pipefail
ID=$1; LANG_=$2; B=$(realpath -m "${3:-/tmp/vb-$ID-$LANG_}"); FPS=25; W=4
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$HERE/../.." && pwd)
python3 "$HERE/timeline.py" "$ROOT/video/$ID/$LANG_.json" "$B"
DUR=$(python3 -c "import json;print(json.load(open('$B/story.json'))['duration'])")
N=$(python3 -c "import math;print(math.ceil($DUR*$FPS))")
CH=$(( (N + W - 1) / W )); : > "$B/parts.txt"
for k in $(seq 0 $((W-1))); do
  a=$((k*CH)); b=$(( (k+1)*CH - 1 )); [ $b -ge $N ] && b=$((N-1))
  node "$HERE/capture.js" "$B" $a $b "$B/part$k.mp4" $FPS &
  echo "file '$B/part$k.mp4'" >> "$B/parts.txt"
done
wait
mkdir -p "$ROOT/video/out"
OUT="$ROOT/video/out/lesson-$ID-$LANG_.mp4"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$B/parts.txt" -i "$B/voice.wav" -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 160k -af loudnorm=I=-14:TP=-1.5 -shortest "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
echo "$OUT"
