#!/usr/bin/env bash
# Thin wrapper: canonical implementation lives in scripts/wslc/up.sh.
set -euo pipefail
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
exec bash "$REPO_ROOT/scripts/wslc/up.sh" "$@"
