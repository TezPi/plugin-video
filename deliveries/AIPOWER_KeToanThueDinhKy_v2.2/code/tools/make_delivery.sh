#!/usr/bin/env bash
# Builds the hand-off folder deliveries/AIPOWER_KeToanThueDinhKy_<version>/ at the repo root:
#   video/          the rendered film
#   after-effects/  the AE build script + assets, laid out so the script finds ../assets and saves the .aep here
#   code/           snapshot of this project's tracked source (no node_modules, renders or the preview video)
# Usage (from anywhere): bash projects/AIPOWER_KeToanThueDinhKy/tools/make_delivery.sh v2.2
set -euo pipefail
VER=${1:?version, e.g. v2.2}
cd "$(dirname "$0")/.."
OUT="$(git rev-parse --show-toplevel)/deliveries/AIPOWER_KeToanThueDinhKy_$VER"
rm -rf "$OUT"
mkdir -p "$OUT/video" "$OUT/after-effects/ae" "$OUT/code"
cp preview/AIPOWER_KeToanThue_v2.mp4 "$OUT/video/AIPOWER_KeToanThue_$VER.mp4"
cp ae/AIPOWER_KeToanThueDinhKy_build.jsx "$OUT/after-effects/ae/"
cp -r assets "$OUT/after-effects/"
git ls-files -z | grep -zv '^preview/' | xargs -0 cp --parents -t "$OUT/code"
echo "$OUT"
