// Builds the Windows app folder for Frameyar.
//
//   bun scripts/package-frameyar.mjs [outDir]
//
// The output is a folder, not a single file: the compiled exe carries the CLI's code, and the
// CLI reads its data (the Studio UI, the templates, the render worker, the vendored GSAP and
// the runtime artifact) from the folder it sits in. So the exe goes INTO a copy of dist/.
//
// The exe is not code-signed. Windows SmartScreen shows an "unknown publisher" prompt until
// it is signed with a certificate.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const CLI_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(CLI_ROOT, "dist");
// Default: <repo>/app/Frameyar, next to the checkout.
const OUT = resolve(process.argv[2] ?? join(CLI_ROOT, "..", "..", "..", "app", "Frameyar"));
const EXE_NAME = "frameyar.exe";

function step(message) {
  console.log(`[package] ${message}`);
}

function fail(message) {
  console.error(`[package] ${message}`);
  process.exit(1);
}

if (process.platform !== "win32") fail(`this script builds the Windows app; it is running on ${process.platform}`);
if (!existsSync(join(DIST, "studio", "index.html"))) fail("dist/studio is missing. Run `bun run build` at the repo root first.");
if (!existsSync(join(DIST, "templates"))) fail("dist/templates is missing. Run `bun run build` at the repo root first.");

const templates = readdirSync(join(DIST, "templates")).filter((name) => name.startsWith("frameyar-"));
if (templates.length === 0) fail("no frameyar-* templates in dist/templates");

mkdirSync(OUT, { recursive: true });
step(`compiling ${EXE_NAME}`);
// On Windows, spawning "bun" without a shell does not find a `bun` that has no .exe next to it,
// so take the binary path from an explicit argument or from `bun` itself when it is on PATH.
const bunExe = process.env.BUN_EXE ?? (process.platform === "win32" ? "bun.exe" : "bun");
const compile = spawnSync(
  bunExe,
  ["build", "./bin/hyperframes.mjs", "--compile", "--target=bun-windows-x64", "--outfile", join(OUT, EXE_NAME)],
  { cwd: CLI_ROOT, stdio: "inherit" },
);
if (compile.error) fail(`could not start bun: ${compile.error.message}`);
if (compile.status !== 0) fail(`bun build --compile exited with code ${compile.status}`);

step(`copying node.exe: the render and lint workers run as plain scripts`);
cpSync(process.execPath, join(OUT, "node.exe"));

step(`copying the CLI's data beside it (${templates.length} Frameyar templates)`);
// Everything the exe looks up from its own folder. Source maps and type declarations are not read at run time.
cpSync(DIST, OUT, {
  recursive: true,
  filter: (src) => {
    const name = src.split(/[\\/]/).pop() ?? "";
    return !name.endsWith(".map") && !name.endsWith(".d.ts") && name !== ".tsbuildinfo";
  },
});

// The exe's version comes from the CLI package; write it where the launcher and a person can read it.
const cliPackage = JSON.parse(readFileSync(join(CLI_ROOT, "package.json"), "utf8"));
const version = cliPackage.version;
// tsup keeps a few packages external (acorn, esbuild, sharp, puppeteer-core, ...). node.exe runs
// the workers as plain scripts, so those packages must exist beside them. `sharp` is needed by the
// studio-server capture path but is not a direct dependency of the CLI package.
const dependencies = { ...cliPackage.dependencies, sharp: cliPackage.dependencies?.sharp ?? "^0.35.5" };
writeFileSync(
  join(OUT, "package.json"),
  JSON.stringify({ name: "@hyperframes/cli", version, private: true, type: "module", dependencies }, null, 2) + "\n",
  "utf8",
);
step("installing the runtime dependencies beside the exe");
const install = spawnSync(bunExe, ["install", "--production", "--ignore-scripts"], { cwd: OUT, stdio: "inherit" });
if (install.error) fail(`could not install runtime dependencies: ${install.error.message}`);
if (install.status !== 0) fail(`bun install exited with code ${install.status}`);

writeFileSync(
  join(OUT, "frameyar.json"),
  JSON.stringify(
    {
      name: "Frameyar",
      version,
      exe: EXE_NAME,
      start: `${EXE_NAME} preview`,
      templates,
      builtAt: new Date().toISOString(),
    },
    null,
    2,
  ) + "\n",
  "utf8",
);

step(`done: ${OUT}`);
step(`run it from a project folder:  ${EXE_NAME} preview`);
