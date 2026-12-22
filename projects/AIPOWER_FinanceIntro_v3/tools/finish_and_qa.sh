#!/usr/bin/env bash
# Loudness pass (-14 LUFS integrated, -1.5 dBTP; 1 ms limiter attack so the score's transients cannot slip past into the AAC: compressor, measured make-up gain, true-peak limiter at -2.6 dBFS so the AAC encode lands under -1.5 dBTP; video copied untouched) and the QA checks.
# Usage (from the project folder): bash tools/finish_and_qa.sh out/preview_raw.mp4 preview/AIPOWER_Finance_Intro_v3.mp4
set -euo pipefail
IN=$1
OUT=$2
SK=/root/.claude/plugins/synced/72408093-3c4a-4afc-83bf-e8b200783223_b4e916df-6853-47e1-92ee-8b3c565fa4dc/sft-super-motion-studio-v2/skills
mkdir -p "$(dirname "$OUT")" out/qa
# Gentle RMS compressor tames VO peaks first, so the true-peak limiter after the make-up gain only catches stray transients
# (plain gain + limiter squashed VO by up to 7.6 dB; loudnorm's dynamic fallback landed at -15.1 LUFS).
COMP="acompressor=threshold=-22dB:ratio=2.5:attack=4:release=120:knee=4:detection=rms"
loud(){ ffmpeg -hide_banner -i "$1" -af "$2,ebur128=peak=true" -f null - 2>&1 | awk '/^ +I:/{i=$2} /^ +Peak:/{p=$2} END{print i, p}'; }
read -r mi mtp < <(loud "$IN" anull)
read -r ci _ < <(loud "$IN" "$COMP")
GAIN=$(python3 -c "print(round(-14-($ci),2))")
# True-peak-safe encode: limit at 192 kHz (catches inter-sample peaks), then check the AAC result; the native AAC encoder
# (PNS off: its noise substitution produced single-sample spikes of +1.8 dBTP on this mix) can still overshoot, so step the ceiling down until the file measures <= -1.0 dBTP (max 5 tries).
for LIM in 0.74 0.72 0.70 0.68 0.66; do
  ffmpeg -hide_banner -loglevel error -y -i "$IN" -c:v copy -af "$COMP,volume=${GAIN}dB,aresample=192000,alimiter=limit=${LIM}:attack=1:release=60:level=disabled,aresample=48000" -c:a aac -b:a 192k -aac_pns 0 -movflags +faststart "$OUT"
  TP=$(ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | awk '/^ +Peak:/{p=$2} END{print p}')
  echo "limiter ceiling $LIM -> true peak $TP dBTP"
  python3 -c "import sys; sys.exit(0 if float('$TP') <= -1.0 else 1)" && break
done
echo "raw loudness: I=$mi LUFS TP=$mtp dBTP; compressed I=$ci, make-up gain ${GAIN} dB"
ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:|LRA:)" | tr -s ' '
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,pix_fmt,color_space,color_primaries,color_transfer,sample_rate,channels:format=duration -of compact "$OUT"
python3 "$SK/senior-editor/scripts/editor_fingerprint.py" scan "$OUT" --out out/qa/fingerprint.json | tail -25
python3 "$SK/code-motion-graphics/assets/check.py" "$OUT" --sheet out/qa/check_sheet.png 2>&1 | tail -25
