#!/bin/sh
# Compile Pawverse PawLang modes to WebAssembly for the web.
# Pipeline: .paw --pawc-wasm (PawLang compiler, antlerpaw/pawlang)--> WAT
#           --tools/wat2wasm.mjs (vendored original assembler)--> .wasm
# No LLVM, no Emscripten, no transpiling PawLang to JS. The browser host
# (index.html) is thin: framebuffer, keys, random, print only.
# PAWLANG_DIR points at a checkout of antlerpaw/pawlang.
set -eu
cd "$(dirname "$0")"
PAWLANG_DIR="${PAWLANG_DIR:-../../../pawlang}"
if [ ! -f "$PAWLANG_DIR/wasm/pawc-wasm.paw" ]; then
  echo "pawlang checkout not found at $PAWLANG_DIR" >&2
  echo "clone antlerpaw/pawlang next to this repo or set PAWLANG_DIR" >&2
  exit 1
fi
CC="${CC:-cc}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

"$CC" -O2 -Wall -o "$tmp/pawc-bootstrap" "$PAWLANG_DIR/bootstrap/pawc.c"
"$tmp/pawc-bootstrap" "$PAWLANG_DIR/wasm/pawc-wasm.paw" -o "$tmp/pawc-wasm.s"
"$CC" -O2 -o "$tmp/pawc-wasm" "$tmp/pawc-wasm.s" "$PAWLANG_DIR/runtime/runtime.c"
"$tmp/pawc-wasm" --version

mkdir -p wasm
for mode in snake puppygirl hybrid battle rocket; do
  "$tmp/pawc-wasm" "$mode.paw" -o "$tmp/$mode.wat"
  node tools/wat2wasm.mjs "$tmp/$mode.wat" "wasm/$mode.wasm"
  echo "built wasm/$mode.wasm from $mode.paw"
done
echo "pawverse pawlang wasm build OK"
