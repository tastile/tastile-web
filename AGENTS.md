# AGENTS.md

> **薄い dispatcher**。Repository-local contract。正本は `../AGENTS.md`（workspace 全体）、
> `../architecture/README.md`（システム構造・infra・運用の正本）、`../tastile-core/v1/`（domain & API）。この file は web
> layer 固有の command / directory / 進行中事実にだけ責任を持つ。
>
> `CLAUDE.md` は同等の thin adapter（Claude Code 用）。Codex / Cursor 等はここを読む。

## 必ず先に読む正本

| 内容 | 場所 |
| --- | --- |
| workspace 全体契約（cross-repo / 並列化 / commit / Python 禁止 / Bun 固定） | `../AGENTS.md` |
| 全体方針・認証・インフラ | `../architecture/README.md`、`../architecture/model/sot-registry.yaml` |
| domain・schema・不変条件・API | `../tastile-core/v1/` (00 = 語彙, 02 = entities, 10 = invariants, 14 = endpoints) |
| v1 仕様正本 | `../tastile-core/v1/` 配下 16 章 (00..15) |
| Claude Code 設定・skills 関係 | `CLAUDE.md`（Claude Code 用 thin adapter — 重複解消済み、ADR pointer 経由で参照） |
| **architectural decisions（ADR catalog）** | `../architecture/generated/adrs.md` (生成索引) と `../docs/adr/`。実装判断で迷う場合は必ず catalog を確認し、なければ新 ADR を起こす |

これら 6 系列を読み終えるまで実装判断しない。

## Canonical architectural decisions (ADR pointer)

`../docs/adr/` のうち、`tastile-web` で binding されるもの:

| ADR | 適用範囲（web 側） |
| --- | --- |
| [ADR-0001](../docs/adr/0001-agent-toolchain.md) | Bun / ripgrep / Biome off / Knip 6 / Vitest 4 など toolchain 固定 |
| [ADR-0003](../docs/adr/0003-i18n-inline-literal-remediation.md) | policy §11 — `i18n-literal-guard` Skill の判定基準 |
| [ADR-0005](../docs/adr/0005-skills-and-mcp-extensions.md) | Skills catalog、Codex role canonical。`.claude/skills/` / `.agents/skills/` の境界 |
| [ADR-0007](../docs/adr/0007-release-branch-and-ticket-workflow.md) | weekly sprint の `release-x-y-z` branch + Issue 番号 ticket branch |
| [ADR-0008](../docs/adr/0008-structured-recovery-checkpoint.md) | soft / hard checkpoint、execution generation、fencing token |
| [ADR-0009](../docs/adr/0009-github-projects-work-state.md) | GitHub Projects Kanban を durable work state に pin |
| [ADR-0012](../docs/adr/0012-infisical-secrets-source-of-truth.md) / [ADR-0015](../docs/adr/0015-secret-store-and-workload-identity.md) | current / target secret SoT は Infisical。GitHub OIDC / GCP-native workload identity を使う |
| [ADR-0021](../docs/adr/0021-retire-per-commit-review.md) | 旧 per-commit reviewer loop 廃止。commit / merge 前は `verify-tastile-change` による binding verification |

ADR を 1 件も読まずに実装判断した場合、`verify-tastile-change` から差し戻し。

## Repository facts（repo-local のみ）

- **役割**: `tastile-core` API の thin client。business logic は持たない。Windows primary は `tastile-desktop`。
- **Stack**: Bun 1.3.x / Next.js 16 (App Router) / React 19 / TypeScript 5 / Tailwind v4 /
  Mantine v9 / Zod / Zustand / TanStack Query / Vitest 4 / Playwright 1.62 / Knip 6 /
  Biome 1.9（biome linter/formatter off、ESLint 9 が lint） / ripgrep。
- **Backend**: `tastile-core`（Rust/axum）。PostgreSQL への直接接続は auth schema のみ許可 (root ADR-0016 / 2026-08-22 決定)。
  runtime の platform は root ADR が正本 (正式リリース構成は ADR-0025 の self-hosted Ubuntu VM + Docker Compose + Caddy/Cloudflare Tunnel。旧 Cloud Run 案 ADR-0014 は stale line のみ)。
- **Auth**: Better Auth（email+password / Google / Apple / email OTP / TOTP）を本 app の route handler で運用する
  (`src/shared/auth/better-auth/`)。BFF → core の credential は現在 `TASTILE_WEB_BRIDGE_SECRET` (shared secret) で、
  root ADR-0016 で Better Auth JWT (JWKS 検証) に置き換わる予定。secret は Infisical の `/tastile/web` path から取得する
  (current / target とも ADR-0012 / ADR-0015 の Infisical)。
- **Sync**: poll + SSE。`active_tile` / `phase` 等の browser-local execution state は cloud に保存しない。
- **Route structure**: `/` (landing)、`/dashboard/*` (main UI)、`/app/*` → `/dashboard` へ permanent redirect
  (`next.config.ts`)、`/api/*` (Stripe, OpenAPI, proxy 等)。dashboard 機能追加は `/dashboard` へ。
- **Directory layout (Feature-Sliced Design)**: `src/app/`（routes, api）、`src/shared/`（cross-cutting）、
  `src/features/`（create-tile, execute-tile, manage-*, marketing, view-notifications）、
  `src/widgets/`（app-shell, activity-bar, floating-header, side-tool-panel）、
  `src/views/`（dashboard）、`src/{tile,execution,calendar}/`（domain slice）、
  `src/lib/`（legacy 非 FSD: account / api / billing / notifications / projection / scheduler / security /
  styles / theme / upstream / vendored）。旧 `src/lib/{domain,core,storage,hooks}` 形は FSD 化により deprecated。
- **`src/lib/vendored/mantine-schedule`**: vendor copy（npm 取得なし）。Knip ガード対象。
  触らない（編集時は upstream PR or ADR 必須）。
- **Container**: `Containerfile`（Dockerfile ではない）、`oven/bun:1.3.14` build →
  `node:20-bookworm-slim` run、`output: "standalone"`。

## Repository invariants（repo-local、不変条件）

- **Facts, Not States**: `status` / `running` / `active` は stored field ではなく derived。
  Command → Validation → Event → Store → Reducer → AppState の経路のみで state 更新。
- **Events are facts**（TileStarted, TileCompleted 等）。UI action (`ClickedButton`) は event ではない。
- **No `kind` 文字列 enum**: v1 は数値定数のみ。
- **No `_old/` 編集**: deprecated archive。触らない。
- **No derived state field** を storage に置かない。
- **CLI-First**: 全 business logic は Command API 経由。AI 用 backdoor API を作らない。
- **No business logic in client**: domain は `tastile-core` のみが所有。
- **No policy §10 violation**: 新規 Python script は作らない（本日 2026-08-12 に `scripts/*.py`
  debug helper 6 件が残存していたが削除済み）。
- **`src/lib/test`** （mock-pool / setupTestPoolFromEnv）の名前は責務不明瞭 → `src/shared/testing/` か
  `src/test-utils/` への rename を将来 ADR で扱う。現状は maintenance 内のみ。

## Canonical commands（`package.json` 由来・変更禁止）

| 用途 | command |
| --- | --- |
| dev server | `bun dev` |
| production build | `bun run build` |
| product artifact | `bun run build:prod` |
| biome check | `bun run lint:biome` |
| eslint | `bun run lint` |
| typecheck | `bun run typecheck` |
| knip | `bun run knip` |
| vitest unit | `bun run test:unit` |
| vitest single | `bun test path/to/file.test.ts` |
| playwright e2e | `bun run test:e2e` |
| openapi regen | `bun run generate-types` |
| react-doctor | `bun run doctor` |
| **fast PR smoke** (per-PR, no build:prod) | `bun run check` (also runs in `.github/workflows/pr-smoke.yml`) |
| **standard gate** | `bun run check:release` = check + bun audit + `build:prod` |
| **release checkpoint journal** (ADR-0008) | `scripts/release/release-checkpoint.sh` → `docs/journal/<env>/<date>.jsonl` |
| **release tag cut** (ADR-0007 D-4) | `scripts/release/tag-release.sh <X.Y.Z> [--push]` |
| **journal init** | `scripts/release/init-journal.sh <env>` |

完成基準は `bun run check` を **0 error / 0 actionable warning / 0 unjustified suppression** で通すこと。
`bun audit` の 4 ignore（`GHSA-qx2v-qp2m-jg93`、`GHSA-6g55-p6wh-862q`、`GHSA-r28c-9q8g-f849`、
`GHSA-f88m-g3jw-g9cj`）は記録済みで変更禁止。E2E touch 時は必ず Playwright を走らせる。
UI 変更は実 browser screenshot を `.tmp/` に残して判定。

CI 側の gating:

- per-PR は `.github/workflows/pr-smoke.yml`（`pr-smoke / pr-smoke`）で `bun run check` のみ
- release branch + main は `.github/workflows/quality.yml`（`quality / verify`）で `bun run check:release`
- 公開 main への PR は `.github/workflows/release-source-check.yml`（`Release-source check / release-source`）
  で head が `release-X-Y-Z` pattern であることを必須化する
- weekly cron は `.github/workflows/recovery-drill.yml` で `scripts/release/` + `bun run check` を round-trip

## Repository configuration hotspots（要 attention）

- **`eslint.config.mts` ignores**: `**/src/test/**`, `**/src/shared/**`, `**/src/views/**`,
  `**/src/widgets/**`, `**/src/features/**`, `**/e2e/**`, `**/scripts/**`, `**/src/components/**`（dead、
  FSD 移行完了につき削除候補）。これらは production source directory を丸ごと ignore。**新規 ESLint
  error を握りつぶす口にはしない。** もし ignore を増やしたい場合は別 ADR で扱う。
- **`biome.json`**: `formatter.enabled: false` / `linter.enabled: false`。`bun run lint:biome` は
  `biome check .`（構文 & JSON 検証のみ）。実 lint は ESLint。
- **`knip.json`**: `project: ["src/**"]`、`ignore: ["src/lib/vendored/**"]`、
  `ignoreBinaries: ["wslc"]`。
- **`vitest.config.ts`**: `envDir: false`、`E2E_BYPASS_AUTH=""` を **意図的に空上書き** で `.env.local`
  の auth bypass を無効化（コメント内説明あり）。`--localstorage-file=…` で Node の experimental
  warning を source 解決（境界で filter しない）。
- **`playwright.config.ts`**: `webServer.env` ブロックがインデント崩れている既存形（commit
  `ecb4afc3` で audit issue #96 由来の `TASTILE_WEB_BRIDGE_SECRET` 追加）。`env` 内に収めるのが本来形。
- **`.gitignore`**: `.tmp/`、`.reference/`、`evidence/*.{log,network-response}`、
  `openapi.json`、`.openapi-cache.json`、`dev-server.{log,pid}`、`docs/evidence/**/screenshots/`
  等が ignore 対象（policy §30/§31 準拠）。

## Environment & secrets

- Secret の唯一の正本は Infisical。development / staging / production project の
  `/tastile/web` path から取得し、別の永続コピーを作らない。
- `bun dev`、`bun run dev:staging`、`bun run dev:prod` は `scripts/run-with-infisical.mts` を通す。
  Infisical 認証・取得に失敗した場合は fail closed とし、dotenv fallback を使わない。
- `.env.example` は Infisical の key name だけを空値で列挙した生成 schema。値を追記しない。
  `../scripts/restore-infisical-env.ps1 -Repository web -Environment <development|staging|production>`
  は復旧が必要な場合だけローカルファイルを生成する。生成したファイルは gitignore 対象であり、
  使用後に削除する。
- `.env.local` に書くつもりだった値は component test の auth short-circuit 境界を維持し、
  Vitest の envDir は無効のままにする。必要なテスト値も Infisical から取得する。

## Working agreements（house rules）

- source code（identifier / comment / log）と commit message は英語。Issue / PR / review /
  内部文書は日本語。localization resource は例外。
- commit message は `<type>: <short title>`（例: `fix(create-tile): ...`）。
- package manager は Bun。text search は `rg` / `rg --files`。新規 script を `.py` で作らない
  （shell か TypeScript）。新規 container definition は `Containerfile`。
- project 固有 rule は repository に残す。global 設定や agent の私的 memory だけに置かない。

## Skill list（`.agents/skills/`、`../AGENTS.md` 経由で activate）

- project-init Skills（`rebuildup/aude-skills`、旧称 `rebuildup/project-init` は redirect）は `.agents/skills/` に
  materialize 済みで `skills-lock.json` が source / hash の正本。`.claude/skills/` は symlink adapter。
  bootstrap / update は `mise run skills-bootstrap` / `mise run skills-update`（= `bunx skills`）。
  導入済み skill の trigger と使い分けは各 `SKILL.md` frontmatter が正本。
- project-local Skill: `i18n-literal-guard` — policy §11 の hardcoded literal 検出、
  JSX / doc-comment / identifier の監査と i18n bundle への移送手順を提供。
- `react-doctor` — UI 規約違反検出（`bun run doctor`）。
- workspace 共通（root repo 側、`../.agents/skills/`）: `cross-repo-contract-check`、
  `verify-tastile-change`（commit / merge / ship の直前に実行。旧 per-commit reviewer loop は
  廃止済み ADR-0021）、`plugin-version-audit`（pinned 依存 drift の監査）。

## Pitfalls（実測ベースの罠）

- **`workspace snapshot` は stale**: session 開始時に shell の cwd が `C:\Users\rebui\work\` 配下を
  指すが、実作業 tree は `C:\Users\rebui\Desktop\tastile\tastile-web\`。**`git status` を毎回実 tree で
  取り直せ**。
- **`scripts/*.py` の再発防止**: ESLint ignore に `**/scripts/**` が入っているため `.py` を lint で
  検出できない。code review gate と pre-commit reviewer が最後の砦。
- **`src/lib/components/` 名の罠**: `eslint.config.mts` ignores に `**/src/components/**` があるが
  `src/components/` ディレクトリは実在しない（FSD 移行完了）。dead entry として整理対象。
- **policy §11 violations（i18n hardcoded literal）**: `src/features/create-tile/ui/**` および
  `src/execution/model/**`、`src/shared/stores/quick-create-store.ts` の doc-comment に日本語 hardcoded
  literal が点在。i18n bundle（`src/shared/i18n/sections/**/*.ts`）は正しくできているので、JSX literal は
  i18n 経由に統一すべき。`.agents/skills/i18n-literal-guard/SKILL.md` の workflow と
  `scripts/audit-i18n-literals.mts` を gate として使う。次のスコープ大きい refactor 候補として ADR 記録予定。
- **`bun run test <path>` の罠**: 旧 AGENTS.md で `bun test src/lib/storage/event-store.test.ts` と
  書かれていたが、`src/lib/storage/` ディレクトリは FSD 移行で消滅。実体は `src/shared/...` 配下。
  `bun test path` または `bun run test:unit` 経由が安全。
- **`patch` tool の Windows lint 偽陰性**: `patch` 後 `lint: file /c/Users/... does not exist` を
  返すことがあっても、`resolved_path` / `files_modified` で書き込み成功を確認可能。lint 偽陰性。
  再書き込み禁止（二重書き込み）。
- **`auto-prepended nextjs-agent-rules`**: `next dev` が AGENTS.md 末尾に
  `BEGIN/END:nextjs-agent-rules` ブロックを自動再注入。committed block は残す。diff 内で一度消しても
  `next dev` 起動で復活する。

## Implementation status (snapshot 2026-08-12)

- ✅ `tastile-core` API client + FSD 移行完了、`EventStore`、`use-execution-engine`、`/dashboard` shell。
- ✅ v1 Tile ドメインモデル・Command/Event/Validator/Reducer/CommandHandler 実装済み（`src/lib/domain`、
  `src/lib/core`、`src/tile/model/v1`）。
- ⚠️ v1 architecture drift が部分残存（independent `Execution` snapshots / quota / auth hardening）。
- ⚠️ `src/features/create-tile/**` の i18n hardcoded literal が policy §11 違反。別 ADR / refactor。

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


## Constitution / operating profile

- repository-local top-level contract: [`constitution/CONSTITUTION.md`](constitution/CONSTITUTION.md)
- current Operating Model: [`organization/profiles/release-driven-solo.md`](organization/profiles/release-driven-solo.md)
- cross-repo shared decisions remain owned by the Tastile workspace root; this repository owns its local implementation / validation / delivery facts.
