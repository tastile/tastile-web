# ADR-0002: guard 規約適合のための構造リファクタリング

- Status: Accepted
- Date: 2026-12-25
- Related: tastile-web#336, tastile-web#335, rebuildup/aude-skills#322

## Context

`guard`（aude-skills v0.20.1 catalog + AG-*）の全件検査で、リポジトリの
構造・命名・配置が共通規約と広く不整合であることが顕在化した（1635件）。
単なる件数圧縮ではなく、所有境界ごとに原因を直す。

## Decisions

### 1. vendored コードの配置

Mantine schedule の vendor copy は `external/mantine-schedule/` に置く。
規約側に vendored upstream の例外契約（`external/**`）があり、producer が
付けた名前・階層を自前で書き換えないことが所有境界である。依存は
`@external/*` alias で参照し、Knip / ESLint の対象外として明示する。
内容の変更は upstream PR か本ADRの改訂を前提とし、機械的な一括整形はしない。

### 2. 生成物の所有

OpenAPI 型は `scripts/openapi/sync.ts`（CI/ビルドの正本）と
`scripts/openapi/generateTypes.ts`（開発時取得用）が、
`src/shared/api/v1/openapi-generated.d.ts` 一本を生成する。
生成器の後処理で holder 型（`Paths`/`Components`/`Webhooks`/`Operations`）と
ChangeValue の `Identifier` variant を PascalCase/短形へ変換し、再生成しても
検査契約が保たれる。生成物の手編集は禁止する。

### 3. 単一子ディレクトリの平坦化

FSD スライスで `ui/` しか持たないもの、`views/dashboard/`、
`execution/model/`、`calendar/model.ts` 等の中間階層は、実体のある
モデル/API層を持たない場合に平坦化する。フレームワークが必須とする
ディレクトリ（`.github/actions/<name>/`、`.githooks/`、`docs/adr/` 等）は
平坦化せず、具体的な仕様（GitHub Actions の composite action 規約、
git hooksPath、ADR配置契約）を根拠として残す。

### 4. ファイル数上限への対応

10件超のディレクトリは数合わせで分割せず、責務・凝集度で再分割する
（テストは対象領域別、UIはパネル/ステップ別、APIはリソース別）。
分割に伴う import 経路の変更は機械的に追随させ、型検査と対象テストで証明する。

### 5. 証跡・資産の配置

一時証跡は追跡しない（`.tmp/`、生成先 `docs/evidence/`）。
恒久的な調査成果は `docs/research/` へ昇格する。公開資産は表示契約を
検証した上で WebP 等の恒久形式へ寄せ、URL契約が固定のものは
`.config/media-exceptions.json` に理由とともに明示する。

## Warning dispositions (guard --all)

- AG-DOC-001（context budget hint）: AGENTS.md の成長は能力担当表と実行経路契約の追加であり、
  重複の写しではない。担当表は `docs/agents-skills.md` へ分離して dispatcher を短く保つ。
  per-PR の成長は閾値未満に収まる見込みで、最終候補でも hint が残る場合は本項を証明とする。
- AG-TEST-001（assertion-less）: 対象specは support helper（`expectHeaderPresent` 等、
  定義側に expect を含む）で検証しており、検査側の横断認識を guard 本体で修正した
  （rebuildup/guard#182）。空catchは記録付きへ修正済み。
- AG-SEC-003（http:// / innerHTML）: `http://tastile-api:31400` は container内DNS名であり
  loopbackと同等に非外部とみなすよう guard 本体を修正した。`dangerouslySetInnerHTML` の
  2件（themeScript / journey script）は補間なしの静的文字列であり、静的値のみ除外するよう
  guard 本体を修正した（補間・memberアクセス・計算式は引き続き検出）。

## Vendored attestation

`external/**` の vendored 源码は `.config/vendor-attestation.json`
（path→sha256 の manifest）で来歴を固定する。guard の attestation 例外は
manifest 登録済みで hash 一致するファイルのみを免除し、未登録・改変ファイルは
通常どおり検査される（改変の負例で検証済み）。vendor 更新時は manifest を再生成する。

## Consequences

- FSD レイヤ（`ui/`/`model/`）は実体のあるスライスでのみ維持される。
- `src/lib/api/v1/` の死んだミラーは廃止し、生成物は shared 一本になる。
- 構造変更は AGENTS.md のディレクトリ説明へ反映する。
