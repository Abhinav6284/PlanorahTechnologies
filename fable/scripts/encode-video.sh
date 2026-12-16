#!/usr/bin/env bash
# Encode a Higgsfield clip (HIGGSFIELD_ASSETS.md, ASSET 02 or 03) for the web: silent, poster-first, two sizes,
# H.264 MP4 for every browser and VP9 WebM where it is smaller. Needs FFmpeg 6+.
#
#   scripts/encode-video.sh <input.mp4> <public/assets/hero> <hero-p-loop>
#
# Budget: the 1080p MP4 must stay under 2.5 MB; the script prints sizes so it can be checked.
set -euo pipefail
in="$1"; out="$2"; name="$3"
mkdir -p "$out"
for h in 1080 720; do
  ffmpeg -y -i "$in" -an -vf "scale=-2:${h}:flags=lanczos,fps=24" -c:v libx264 -preset slow -crf 26 \
    -pix_fmt yuv420p -movflags +faststart -profile:v high "$out/${name}-${h}.mp4"
  ffmpeg -y -i "$in" -an -vf "scale=-2:${h}:flags=lanczos,fps=24" -c:v libvpx-vp9 -b:v 0 -crf 38 \
    -row-mt 1 -deadline good "$out/${name}-${h}.webm"
done
# Poster from the first frame, so the still and the first video frame match exactly.
ffmpeg -y -i "$in" -frames:v 1 -vf "scale=-2:1080" "$out/${name}-poster.png"
ls -l "$out"/${name}-*
