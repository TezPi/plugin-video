#!/usr/bin/env bash
# Picture in 3 ranges + sound in its own process, all at once (one browser tab each, so no frame leaks), then joined losslessly.
# Usage: bash tools/render_parallel.sh  ->  out/raw.mov (h264 copy + PCM), checked frame count
set -euo pipefail
N=$(python3 -c "import json;print(json.load(open('remotion/src/timeline.json'))['durationInFrames'])")
A=$((N/3)); B=$((2*N/3))
mkdir -p out/parts; rm -f out/parts/*
pids=()
RANGE=0-$((A-1)) node remotion/render.mjs out/parts/p1.mp4 > out/parts/p1.log 2>&1 & pids+=($!)
RANGE=$A-$((B-1)) node remotion/render.mjs out/parts/p2.mp4 > out/parts/p2.log 2>&1 & pids+=($!)
RANGE=$B-$((N-1)) node remotion/render.mjs out/parts/p3.mp4 > out/parts/p3.log 2>&1 & pids+=($!)
node remotion/render.mjs out/mix.wav > out/parts/mix.log 2>&1 & pids+=($!)
for p in "${pids[@]}"; do wait "$p"; done
for i in 1 2 3; do ffmpeg -hide_banner -loglevel error -y -i out/parts/p$i.mp4 -map 0:v:0 -c copy -an -bsf:v h264_mp4toannexb out/parts/p$i.h264; done
cat out/parts/p1.h264 out/parts/p2.h264 out/parts/p3.h264 > out/parts/all.h264
ffmpeg -hide_banner -loglevel error -y -r 30 -i out/parts/all.h264 -i out/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a pcm_s16le out/raw.mov
GOT=$(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 out/raw.mov | tr -d ',')
echo "frames $GOT / $N"; [ "$GOT" = "$N" ]
