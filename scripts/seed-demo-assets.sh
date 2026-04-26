#!/usr/bin/env bash
# Seed demo assets from the reference Nails & POD source projects.
# Running this multiple times is safe — it overwrites existing placeholders.
#
# Usage:
#   bash scripts/seed-demo-assets.sh
#
# The script copies sample images from the original projects so that the demo
# has something to show out of the box. After running, you can manually drop
# in higher-quality replacement images / videos using the paths printed below.

set -euo pipefail

NAILS_SRC="/Users/cassiecache/Documents/GitHub/Pupa-Pi/Nails"
POD_SRC="/Users/cassiecache/Documents/GitHub/PupaAI/tk-shop-automation/.claude/skills/compositing-images"

# Resolve repo root (folder containing this script's parent).
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(dirname "$SCRIPT_DIR")"
DEST="$REPO_ROOT/public/demo-assets"

NAIL_SHAPES=(almond stiletto coffin oval dragon_claw duck medium_square arrow_head)
POD_SUBTYPES=(tshirt sweatshirt tanktop hoodie baseball-hat)

bold()   { printf "\033[1m%s\033[0m\n" "$*"; }
green()  { printf "\033[32m%s\033[0m\n" "$*"; }
yellow() { printf "\033[33m%s\033[0m\n" "$*"; }

bold "── PicFlow demo asset seeder ──"
echo "Destination: $DEST"
echo

mkdir -p "$DEST/nails/shapes" "$DEST/nails/videos" "$DEST/pod/videos"
for sub in "${POD_SUBTYPES[@]}"; do
  mkdir -p "$DEST/pod/$sub"
done

copy_or_warn() {
  local src="$1"
  local dst="$2"
  if [[ -f "$src" ]]; then
    cp "$src" "$dst"
    echo "  ✓ $(basename "$dst")"
  else
    yellow "  ⚠ missing source: $src"
  fi
}

# Copy only if destination doesn't already exist (don't overwrite user's images).
copy_if_missing() {
  local src="$1"
  local dst="$2"
  if [[ -f "$dst" ]]; then
    echo "  ⤸ keep existing: $(basename "$dst")"
    return
  fi
  copy_or_warn "$src" "$dst"
}

# ───────────────────── Nails per-shape mock output (hand_1 / hand_2 only) ─────────────────────
# We only seed hand_1 / hand_2 fallback images if they're missing. The shape-picker
# thumbnail is drop-in curated — each shape folder has its own <shape>.<ext> or
# curated alternate (see lib/mock/nails.ts for the exact wired path). Seeding
# would risk masking the user's chosen thumbnail, so we leave it alone.
bold "[1/3] Nails hand references (non-destructive, skips if present)"
HAND1_SRC="$NAILS_SRC/templates/Nature hands/nature-hand1.png"
HAND2_SRC="$NAILS_SRC/templates/Nature hands/nature-hand-2.png"
for shape in "${NAIL_SHAPES[@]}"; do
  dir="$DEST/nails/shapes/$shape"
  mkdir -p "$dir"
  copy_if_missing "$HAND1_SRC" "$dir/hand_1.png"
  copy_if_missing "$HAND2_SRC" "$dir/hand_2.png"
done
echo

# ───────────────────── POD mock output images ─────────────────────
bold "[2/3] POD mock output images (product/cover/model/digital_human)"

POD_EX_TS="$POD_SRC/examples/TS"
POD_EX_CAP="$POD_SRC/examples/CAP-BS"

# For each POD subtype, mock the 4 stages of outputs (non-destructive).
pod_seed_one() {
  local subtype="$1"
  local product_src="$2"
  local cover_src="$3"
  local model_src="$4"
  local dh_src="$5"
  local dir="$DEST/pod/$subtype"
  mkdir -p "$dir"
  copy_if_missing "$product_src" "$dir/product.png"
  copy_if_missing "$cover_src"   "$dir/cover.png"
  copy_if_missing "$model_src"   "$dir/model.png"
  copy_if_missing "$dh_src"      "$dir/digital_human.png"
}

# T-shirt — richest reference material available
pod_seed_one "tshirt" \
  "$POD_EX_TS/logo_placement_ref_large.jpeg" \
  "$POD_EX_TS/cover_placement_ref_1.jpg" \
  "$POD_EX_TS/cover_placement_ref_2.jpg" \
  "$POD_EX_TS/dh_compositing_ref_1.png"

# Sweatshirt — fall back to TS refs where specific ones are missing
pod_seed_one "sweatshirt" \
  "$POD_EX_TS/logo_placement_ref_large.jpeg" \
  "$POD_EX_TS/cover_placement_ref_3.jpg" \
  "$POD_EX_TS/cover_placement_ref_4.jpg" \
  "$POD_EX_TS/dh_compositing_ref_1.png"

# Tank Top
pod_seed_one "tanktop" \
  "$POD_EX_TS/logo_placement_ref_small.png" \
  "$POD_EX_TS/cover_placement_ref_2.jpg" \
  "$POD_EX_TS/cover_placement_ref_3.jpg" \
  "$POD_EX_TS/dh_compositing_ref_1.png"

# Hoodie
pod_seed_one "hoodie" \
  "$POD_EX_TS/logo_placement_ref_large.jpeg" \
  "$POD_EX_TS/cover_placement_ref_4.jpg" \
  "$POD_EX_TS/cover_placement_ref_1.jpg" \
  "$POD_EX_TS/dh_compositing_ref_1.png"

# Baseball hat — reuse cap examples (no dedicated model ref available)
pod_seed_one "baseball-hat" \
  "$POD_EX_CAP/product_placement_ref_1.jpeg" \
  "$POD_EX_CAP/product_placement_ref_2.jpeg" \
  "$POD_EX_CAP/product_placement_ref_3.jpeg" \
  "$POD_EX_CAP/product_placement_ref_4.jpeg"

echo

# ───────────────────── Demo videos ─────────────────────
bold "[3/3] Demo videos (if any pre-existing sample)"
# Try to grab a sample POD video from the source project.
POD_SAMPLE_VIDEO="/Users/cassiecache/Documents/GitHub/PupaAI/tk-shop-automation/.claude/skills/generating-video/outputs/TS/PD220-DH-cozy-kitchen_morning.mp4"
if [[ -f "$POD_SAMPLE_VIDEO" ]]; then
  copy_if_missing "$POD_SAMPLE_VIDEO" "$DEST/pod/videos/default.mp4"
elif [[ ! -f "$DEST/pod/videos/default.mp4" ]]; then
  yellow "  ⚠ No source POD sample video found — you need to drop one at public/demo-assets/pod/videos/default.mp4"
fi

if [[ ! -f "$DEST/nails/videos/demo.mp4" ]]; then
  if [[ -f "$DEST/pod/videos/default.mp4" ]]; then
    cp "$DEST/pod/videos/default.mp4" "$DEST/nails/videos/demo.mp4"
    yellow "  ↪ Seeded Nails demo video from POD sample as a fallback (replace with a real Nails video later)."
  else
    yellow "  ⚠ Nails demo video missing — drop one at public/demo-assets/nails/videos/demo.mp4"
  fi
fi

echo
green "Done (non-destructive — existing files were kept). Asset tree:"
echo "  public/demo-assets/"
echo "  ├─ nails/"
echo "  │  ├─ shapes/<shape>/"
echo "  │  │   hand_1.png, hand_2.png      ← result gallery"
echo "  │  │   <shape>.jpg                 ← shape picker thumbnail (see lib/mock/nails.ts for exact filename)"
echo "  │  └─ videos/demo.mp4              ← DROP YOUR DEMO VIDEO HERE"
echo "  └─ pod/"
echo "     ├─ <subtype>/product.png, cover.png, model.png, digital_human.png"
echo "     └─ videos/"
echo "        ├─ default.mp4               ← shared fallback"
echo "        └─ <subtype>.mp4             ← optional per-subtype overrides"
