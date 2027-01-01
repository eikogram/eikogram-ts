#!/usr/bin/env bash
# Rebuild the vendored wasm from the eikogram crate version in Cargo.toml and
# update vendor/eikogram-wasm/BUILT_FROM.
#
# Requires:
#   * the wasm32-unknown-unknown rustup target for the active toolchain
#     (the checked-in build used rustup 1.94);
#   * the wasm-bindgen CLI matching the crate's wasm-bindgen dependency
#     (0.2.132): set WASM_BINDGEN to its path, put it on PATH, or use the
#     wasm-pack cache (searched below);
#   * optional: wasm-opt (set WASM_OPT, put it on PATH, or use wasm-pack's
#     cache) to shrink the generated module.
#
# The eikogram dependency in Cargo.toml is a crates.io version; the version
# recorded in BUILT_FROM is read from that line.
set -eu

HERE="$(cd "$(dirname "$0")/.." && pwd)"
EIKOGRAM_VERSION="$(sed -n 's/^eikogram = { version = "\([^"]*\)".*/\1/p' "$HERE/Cargo.toml" | head -1)"
if [ -z "$EIKOGRAM_VERSION" ]; then
  echo "eikogram version not found in Cargo.toml" >&2
  exit 1
fi

# The rustup cargo shim lives in ~/.cargo/bin; keep it ahead of any
# homebrew cargo on PATH.
export PATH="$HOME/.cargo/bin:$PATH"
cd "$HERE"

find_wasm_bindgen() {
  if [ -n "${WASM_BINDGEN:-}" ] && [ -x "$WASM_BINDGEN" ]; then
    echo "$WASM_BINDGEN"
    return 0
  fi
  for candidate in \
    "$HOME/Library/Caches/.wasm-pack/wasm-bindgen-7aa95a3196549d40/wasm-bindgen" \
    "$HOME/.wasm-pack/wasm-bindgen-7aa95a3196549d40/wasm-bindgen" \
    "$HOME/.cache/.wasm-pack/wasm-bindgen-7aa95a3196549d40/wasm-bindgen"; do
    if [ -x "$candidate" ]; then
      echo "$candidate"
      return 0
    fi
  done
  if command -v wasm-bindgen >/dev/null 2>&1; then
    command -v wasm-bindgen
    return 0
  fi
  return 1
}

find_wasm_opt() {
  if [ -n "${WASM_OPT:-}" ] && [ -x "$WASM_OPT" ]; then
    echo "$WASM_OPT"
    return 0
  fi
  for candidate in \
    "$HOME/Library/Caches/.wasm-pack/wasm-opt-15ca094ddd809d3e/bin/wasm-opt" \
    "$HOME/.wasm-pack/wasm-opt-15ca094ddd809d3e/bin/wasm-opt" \
    "$HOME/.cache/.wasm-pack/wasm-opt-15ca094ddd809d3e/bin/wasm-opt"; do
    if [ -x "$candidate" ]; then
      echo "$candidate"
      return 0
    fi
  done
  if command -v wasm-opt >/dev/null 2>&1; then
    command -v wasm-opt
    return 0
  fi
  return 1
}

BINDGEN="$(find_wasm_bindgen || true)"
if [ -z "$BINDGEN" ]; then
  echo "wasm-bindgen CLI not found (set WASM_BINDGEN or put wasm-bindgen on PATH)" >&2
  exit 1
fi

cargo build --release --target wasm32-unknown-unknown

rm -rf pkg
mkdir -p pkg
"$BINDGEN" --target nodejs --out-dir pkg --out-name eikogram_wasm \
  target/wasm32-unknown-unknown/release/eikogram_wasm.wasm

WASM_OPT_BIN="$(find_wasm_opt || true)"
if [ -n "$WASM_OPT_BIN" ]; then
  "$WASM_OPT_BIN" -Oz -o pkg/eikogram_wasm_bg.opt.wasm pkg/eikogram_wasm_bg.wasm
  mv pkg/eikogram_wasm_bg.opt.wasm pkg/eikogram_wasm_bg.wasm
fi

mkdir -p vendor/eikogram-wasm
cp pkg/eikogram_wasm_bg.wasm pkg/eikogram_wasm_bg.wasm.d.ts pkg/eikogram_wasm.d.ts vendor/eikogram-wasm/
cp pkg/eikogram_wasm.js vendor/eikogram-wasm/eikogram_wasm.cjs
cp LICENSE vendor/eikogram-wasm/LICENSE

{
  echo "$EIKOGRAM_VERSION"
  echo "built with: wasm-bindgen 0.2.132 --target nodejs (eikogram $EIKOGRAM_VERSION from crates.io, gradients feature)"
} > vendor/eikogram-wasm/BUILT_FROM

echo "vendored wasm built from eikogram $EIKOGRAM_VERSION"
