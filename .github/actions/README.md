# Local composite actions

Repository-local GitHub Actions composite actions live here, one directory
per action (the layout GitHub Actions requires for local actions:
`.github/actions/<name>/action.yml`).

- `infisical-secrets/` — fetch secrets from the self-hosted Infisical
  instance using GitHub OIDC machine identity. See its README for the
  input contract and least-privilege caller responsibilities.
