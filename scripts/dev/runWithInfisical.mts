import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const [env, separator, ...command] = process.argv.slice(2);
const envs = new Set(["dev", "staging", "prod"]);
const projectConfigPath = resolve(process.cwd(), ".infisical.json");
let projectConfig: {
  domain?: string;
  projects?: Record<string, { projectId?: string }>;
};

try {
  projectConfig = JSON.parse(readFileSync(projectConfigPath, "utf8")) as typeof projectConfig;
} catch {
  process.stderr.write("The committed .infisical.json project configuration is required.\n");
  process.exit(2);
}

const infisicalDomain = projectConfig.domain?.trim();
const projectId = env
  ? projectConfig.projects?.[env]?.projectId?.trim()
  : undefined;

if (!env || !envs.has(env) || separator !== "--" || command.length === 0) {
  process.stderr.write(
    "Usage: bun scripts/dev/runWithInfisical.mts <dev|staging|prod> -- <command> [args...]\n",
  );
  process.exit(2);
}

if (!infisicalDomain || !projectId || !infisicalDomain.startsWith("https://")) {
  process.stderr.write(
    ".infisical.json must set the HTTPS self-hosted domain and the selected environment project ID.\n",
  );
  process.exit(2);
}

const legacyFiles = readdirSync(process.cwd()).filter(
  (name) =>
    name === ".env" ||
    name === ".dev.vars" ||
    (name.startsWith(".env.") && !name.endsWith(".example")),
);
if (legacyFiles.length > 0) {
  process.stderr.write(
    `Remove legacy local environment files before starting with Infisical: ${legacyFiles.join(", ")}\n`,
  );
  process.exit(2);
}

const child = Bun.spawn(
  [
    "infisical",
    "--domain",
    infisicalDomain,
    "run",
    `--projectId=${projectId}`,
    `--env=${env}`,
    "--path=/tastile/web",
    "--",
    ...command,
  ],
  {
    cwd: resolve(process.cwd()),
    env: { ...process.env, TASTILE_INFISICAL_INJECTED: "1" },
    stdin: "inherit",
    stdout: "inherit",
    stderr: "inherit",
  },
);

process.exit(await child.exited);
