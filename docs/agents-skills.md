# Agent Skills — capability assignments

Capability assignments for tastile-web (extracted from AGENTS.md to keep the root contract a short dispatcher; see docs/adr/ADR-0002-guard-structure-refactor.md). Trigger/scope details remain each SKILL.md frontmatter.

## Agent Skills（能力ごとの担当）

`rebuildup/aude-skills@v0.20.1` を pin した 25 skill が `.agents/skills/`（universal・tracked）に
materialize 済み。`skills-lock.json` が source / ref / commit / content hash の正本。
`.claude/skills/` は symlink adapter。bootstrap / update は `mise run skills-bootstrap` /
`mise run skills-update`（= `bunx skills`）。fresh clone / CI は `bunx skills install --frozen-lockfile`。
trigger と使い分けは各 `SKILL.md` frontmatter が正本。

| 能力 | 担当 Skill | 使う場面 |
| --- | --- | --- |
| delivery | `github-delivery` | Issue / ticket branch / PR / release の lifecycle |
| recovery | `agent-recovery` | 中断からの再開、checkpoint、外部 side effect |
| orchestration | `parallel-orchestration` | subagent への分解・委譲・結果統合 |
| quality-gate | `quality-gate` | verification level、gate、CI |
| design-before-build | `design-refinement` | 非自明な feature / architecture の実装前整理 |
| engineering-decisions | `engineering-decisions` | 実装判断の優先順位、user へ返す判断の境界 |
| correctness | `correctness-assurance` | 不変条件の抽出と最小十分な保証手段 |
| code-naming | `code-naming` | 初回実装・追加・変更時の責務・階層・名前 |
| system-quality | `system-quality` | 要求保存・全体整合・アンチケース排除・改善比較 |
| debug-execution | `debug-execution` | GUI・実行経路の選択が結果を左右する debug / 検証 |
| non-interference-execution | `non-interference-execution` | 全 managed execution の operator 環境非干渉・認定経路・fail-closed |
| secrets | `secrets-management` | secret value の保管・注入・権限（Infisical） |
| security-advisory | `security-maintenance` | 脆弱性情報の取り込みと優先度 |
| security-audit | `security-audit` | 未知 security defect の能動探索 |
| estimation | `agent-delivery-estimation` | 中長期 release 計画の実績ベース見積もり |
| onboarding | `onboarding` | 会話履歴なしで始められる docs |
| prose-artifact | `writing-discipline` | README / ADR / Issue / PR / commit 等、残る文章 |
| interaction-style | `interaction-discipline` | user とのやりとり、質問の絞り方、blocker の見せ方 |
| policy-evaluation | `policy-evaluation` | Skill / policy の評価、context budget |
| skill-selection | `skill-selection` | 導入する Skill の能力ごとの選定 |
| ideation | `idea-discovery` | 既存の延長ではない根本的な発想 |
| supervisor-runtime | `herdr-runtime` | Herdr 等の Supervisor runtime 運用 |
| supervisor-authority | `supervisor-boundary` | 監督専用セッションの実行権限分離 |
| execution-isolation | `sandbox-runtime` | worker ごとの独立 mutable runtime |
| workspace-lifecycle | `worktree-workflow` | worktree の作成・掃除と build cache |
| resource-efficiency | `resource-efficiency` | ディスク・CPU・時間の浪費削減（価値/再現性維持） |
| web-platform | `modern-web-guidance` | HTML/CSS・DOM・ブラウザ側 JS のcapability実装/変更前に対象patternだけ検索する。Next.js 固有は `node_modules/next/dist/docs/` を優先し、上流の広い trigger は組織routerにしない |
| visual-design-foundation | `design-discipline` | 2D視覚成果物・UIの新規設計/大規模再構成の配置・実装前に読む。確定済みCSS等の細部修正や文章のみのtaskには発火させない |
| visual-design | `design-intent` | 視覚方向・briefが未決定、または複数画面で共有・維持が必要な場合だけ使う |

project-local / root 側:

- `i18n-literal-guard`（`.agents/skills/`）— policy §11 の hardcoded literal 検出、
  JSX / doc-comment / identifier の監査と i18n bundle への移送手順。
- `react-doctor` — UI 規約違反検出（`bun run doctor`）。
- workspace 共通（root repo 側、`../.agents/skills/`）: `cross-repo-contract-check`、
  `verify-tastile-change`（commit / merge / ship の直前に実行。旧 per-commit reviewer loop は
  廃止済み）、`plugin-version-audit`（pinned 依存 drift の監査）。

