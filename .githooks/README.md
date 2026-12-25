# Git hooks (web-local)

Install with:

```sh
git config core.hooksPath .githooks
```

`pre-commit` responsibilities, in order:

1. Branch-name pattern check for the release-sprint contract (ADR-0007):
   `main`, an Issue number, or `release-X-Y-Z`. A mismatch warns here and
   hard-fails at PR review.
2. Banned-path scan of the staged diff (policy §10/§11 quick scan):
   `archived/` trees and new Python files are rejected.
3. `guard check` enforcement (aude-skills AG-* rules + common catalog):
   fail-closed. A missing `guard` binary or a non-zero exit blocks the
   commit. Run `guard doctor` to diagnose the local installation.
4. Checkpoint fingerprint append to `docs/journal/local/<date>.jsonl`
   (ADR-0008; local-only, gitignored).

Commit/merge readiness itself is verified separately through
`.agents/skills/verify-tastile-change`.
