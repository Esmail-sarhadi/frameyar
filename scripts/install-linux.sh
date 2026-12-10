#!/usr/bin/env bash
# Install the Linux Frameyar launcher into ~/.local/bin (no sudo).
#
#   bash scripts/install-linux.sh [appDir]
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP="${1:-$ROOT/app/Frameyar-Linux}"
BIN="${XDG_BIN_HOME:-$HOME/.local/bin}"
mkdir -p "$BIN"
test -x "$APP/frameyar" || { echo "built app not found at $APP; run bash scripts/build-linux.sh first" >&2; exit 1; }
ln -sfn "$APP/frameyar" "$BIN/frameyar"
echo "installed: $BIN/frameyar"
echo "add $BIN to PATH if it is not there, then run: frameyar --version"
