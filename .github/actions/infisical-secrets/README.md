# infisical-secrets

Composite action that fetches secrets from the self-hosted Infisical
instance (`https://secrets.rebuildup.dev`) using a GitHub OIDC machine
identity scoped per caller. No long-lived master credential is stored in
the repository.

## Inputs (all required unless noted)

| Input | Meaning |
|---|---|
| `domain` | Self-hosted Infisical domain (from repo vars, never a cloud fallback) |
| `project-id` | Infisical project ID for the target environment |
| `identity-id` | GitHub OIDC machine identity ID |
| `environment` | Infisical environment slug (e.g. `dev`, `staging`, `prod`) |
| `path` | Secret path inside the project (e.g. `/tastile/web`) |
| `export-type` | `env` (default) or `file` |
| `file-output-path` | Destination when `export-type` is `file` (default `.env`) |
| `secret-name` | Optionally fetch a single secret (OIDC verification workflows) |
| `oidc-audience` | OIDC audience (default `https://github.com/tastile`) |

## Caller responsibilities

- Pass project/identity IDs from repository variables per environment;
  never hardcode real IDs or secrets in workflow files.
- Request only the environment/path the job needs (least privilege);
  production secrets must not reach generic PR CI.
- Jobs that fetch secrets must run only on trusted events/branches
  (push to release branches, manual dispatch, schedules), never on
  `pull_request` from forks.
