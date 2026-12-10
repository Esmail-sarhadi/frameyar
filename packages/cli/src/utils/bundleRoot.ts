import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * The folder this CLI's bundled data lives in: `studio/`, `templates/`, the render setup
 * worker, the runtime artifact and `vendor/`.
 *
 * Run from source or from the built `dist/`, that is the folder of the running module.
 * Compiled to a single executable with `bun build --compile`, every module reports the
 * virtual folder `B:\~BUN\root` (the exe's own archive), which does not exist on disk.
 * The data then sits beside the exe, so that is the root to use.
 *
 * `execPath` and `moduleDir` are parameters so the rule can be tested without compiling.
 */
export function bundleRoot(
  moduleDir: string = dirname(fileURLToPath(import.meta.url)),
  execPath: string = process.execPath,
  isCompiled: boolean = isCompiledExecutable(moduleDir),
): string {
  return isCompiled ? dirname(execPath) : moduleDir;
}

/** Bun's compiled executables serve their modules from a virtual drive folder named `~BUN/root`. */
export function isCompiledExecutable(moduleDir: string): boolean {
  const parts = moduleDir.split(/[\\/]+/).filter(Boolean);
  const n = parts.length;
  return n >= 2 && parts[n - 1] === "root" && parts[n - 2] === "~BUN";
}
