#!/usr/bin/env bash
# Build the Linux app folder for Frameyar.
#
#   bash scripts/build-linux.sh [outDir]
#   bash scripts/build-linux.sh --check
#
# Unlike Windows, this is not a single-file executable. A small `frameyar`
# launcher runs the built CLI with the system Node (22 or newer); all data,
# templates and runtime dependencies sit next to it. That keeps workers,
# Chrome and FFmpeg resolution identical to the npm CLI on Linux.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLI="$ROOT/packages/cli"
DIST="$CLI/dist"
OUT="${1:-$ROOT/app/Frameyar-Linux}"

if [[ "${1:-}" == "--check" ]]; then
  OUT="$ROOT/app/Frameyar-Linux"
  echo "check: root=$ROOT"
  echo "check: cli dist=$DIST"
  test -f "$DIST/studio/index.html" || { echo "dist/studio is missing; run bun run build first" >&2; exit 1; }
  test -d "$DIST/templates" || { echo "dist/templates is missing" >&2; exit 1; }
  count="$(find "$DIST/templates" -maxdepth 1 -type d -name 'frameyar-*' | wc -l | tr -d ' ')"
  test "$count" -ge 10 || { echo "expected ten Frameyar templates, found $count" >&2; exit 1; }
  command -v node >/dev/null || { echo "node 22+ is required to build and run the Linux app" >&2; exit 1; }
  command -v npm >/dev/null || { echo "npm is required to install runtime dependencies" >&2; exit 1; }
  echo "check: ok ($count templates, node $(node --version), npm $(npm --version))"
  exit 0
fi

test -f "$DIST/studio/index.html" || { echo "dist/studio is missing; run bun run build first" >&2; exit 1; }
test -d "$DIST/templates" || { echo "dist/templates is missing" >&2; exit 1; }
command -v npm >/dev/null || { echo "npm is required" >&2; exit 1; }

mkdir -p "$OUT"
cp -R "$DIST/." "$OUT/"
find "$OUT" -type f \( -name '*.map' -o -name '*.d.ts' -o -name '*.tsbuildinfo' \) -delete

VERSION="$(node -p "require('$CLI/package.json').version")"
DEPS="$(node -e "
  const p = require('$CLI/package.json');
  const d = { ...p.dependencies, sharp: p.dependencies.sharp || '^0.35.5' };
  process.stdout.write(JSON.stringify({ name: '@hyperframes/cli', version: p.version, private: true, type: 'module', dependencies: d }, null, 2));
")"
printf '%s\n' "$DEPS" > "$OUT/package.json"

echo "[linux] installing runtime dependencies"
(cd "$OUT" && npm install --omit=dev --ignore-scripts --no-audit --no-fund)

cat > "$OUT/frameyar" <<'LAUNCH'
#!/usr/bin/env bash
# Frameyar launcher. The compiled-in Node path is intentionally not used:
# system Node keeps worker processes and npm-installed native modules working.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec node "$HERE/bin/hyperframes.mjs" "$@"
LAUNCH
chmod +x "$OUT/frameyar"

cat > "$OUT/frameyar.json" <<JSON
{
  "name": "Frameyar",
  "version": "$VERSION",
  "exe": "frameyar",
  "start": "./frameyar preview",
  "platform": "linux",
  "builtAt": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
}
JSON

echo "[linux] done: $OUT"
echo "[linux] run it from a project folder:  $OUT/frameyar preview"
