#!/usr/bin/env node
// Minimal wrapper around `vitest --run`. Forwards vitest's exit code.
// Resolves the vitest.mjs entry directly through node_modules to match the
// module-resolution path that `bunx vitest` uses (which `bun run test:unit`
// is supposed to mirror). Wrapping for the wrapper's own sake (e.g. capturing
// the entry path) is intentional — it is not a place to hide warnings.
//
// Test env defaults live in `vitest.config.ts` (`test.env`). We
// intentionally do NOT load `.env.local` here because it sets
// `E2E_BYPASS_AUTH=1` and other production-shape flags that flip
// auth/owner-derivation paths and break the negative-path tests
// (`/api/me` should 401 when no id_token cookie is present, not
// short-circuit on E2E_BYPASS_AUTH and return 200).
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const here = path.dirname(url.fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const vitestEntry = path.join(repoRoot, "node_modules", "vitest", "vitest.mjs");
const testEnv = { ...process.env };

// Several wire-format tests intentionally assert Asia/Tokyo local-midnight
// behaviour. Pin the default zone so the canonical check is reproducible on
// UTC runners while still allowing an explicit operator override.
testEnv.TZ ??= "Asia/Tokyo";

// Vitest 5 writes per-run transform dumps to `os.tmpdir()/<nanoid>` for the
// forks pool and only removes the per-project dir on a clean close; the root
// dir leaks every run (vitest-dev/vitest#11224). On the self-hosted runner
// /tmp is a small tmpfs shared by all repos, so pin TMPDIR inside
// node_modules/.cache — wiped by `git clean`/reinstall each CI run and off
// tmpfs pressure.
const vitestTmp = path.join(repoRoot, "node_modules", ".cache", "vitest-tmp");
fs.mkdirSync(vitestTmp, { recursive: true });
testEnv.TMPDIR = vitestTmp;

// Bun loads mode-specific .env files before invoking this wrapper. Keep
// production/development auth switches from changing unit-test semantics.
for (const key of [
  "E2E_BYPASS_AUTH",
  "NEXT_PUBLIC_E2E_BYPASS_AUTH",
]) {
  delete testEnv[key];
}

const runtimeArgs =
  path.basename(process.execPath).startsWith("bun")
    ? ["--no-env-file", vitestEntry, "run"]
    : [vitestEntry, "run"];

const child = spawn(process.execPath, runtimeArgs, {
  stdio: "inherit",
  cwd: repoRoot,
  env: testEnv,
});
child.on("exit", (code) => process.exit(code ?? 1));
