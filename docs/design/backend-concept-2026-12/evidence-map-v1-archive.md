# Backend concept visuals: 意味論・入力・出力の根拠

この文書は、`out/` の5図版が何を主張し、どのCore仕様または検証済み入出力に支えられているかを対応づける。図版は公開用の説明資料であり、Coreの新しい仕様や性能証明を追加するものではない。

## 1. 図版ごとの意味論

| 図版 | 説明する関係 | 図で表現しているもの | 図で主張しないもの |
| --- | --- | --- | --- |
| `concept-overview` | 宣言が発生・配置・実行・再評価へ進む製品概念 | 要求、保護時間、空き容量、生成配置、未配置、feedback loop | 画面デザイン、顧客データ、solver計測値 |
| `declaration-generation` | 1つのSourceTile宣言から複数のoccurrenceとplacementが生成される関係 | generation、window、duration、split policy、priority、materialize、place | 現在UIに露出している項目だけが能力上限であること |
| `resolution-placement` | 時間容量・不変条件・失敗理由を含む解決 | fixed commitment、candidate window、容量算術、unplaced output、reason registry | solverが常に最適解を返すこと、未配置を隠さない以外のUI挙動 |
| `execution-adjustment` | 実行の事実を残したまま未来の配置を調整する関係 | planned time、pauseを含むactual time、active minutes、未来の再構成、自動化境界 | 実行履歴を改ざんして計画に合わせること |
| `backend-structure` | client/API/domain/storage/workerの責務境界 | command、read model、sync、canonical facts、非同期worker、outbox | 社内運用操作、未公開の管理面、クライアント側でのEffective再計算 |

## 2. 公開例の入力

時間構造と調整の例は `docs/product-public-model.md` の公開派生モデルに合わせた specification-shaped example である。

- レポート要求: 合計240分、1区画45〜90分、期限は金曜23:59、高優先度
- 銀行・行政手続き: 45分、土曜12:00まで、低優先度
- 語学学習: 火曜・木曜07:10から30分
- 平日の作業可能帯: 19:00〜22:00
- 勤務・通勤・睡眠は保護時間として扱う
- 初期配置: 水曜60分、木曜90分、金曜90分
- 木曜の実行: 19:12開始、19:35暂停、19:45再開、20:32終了。経過80分、稼働70分
- 金曜の残要求: 110分。60分+50分へ再構成する
- 土曜の固定所用: 09:00〜11:30。残り30分では45分の銀行・行政手続きを置けない

この例は実顧客記録ではない。公開説明のためにCoreの語彙と制約へ写した合成例であり、検証済みAPI出力とは区別する。

## 3. Coreの入出力に対応する要素

### 宣言と生成

`declaration-generation` の入力 primitive は、Core APIの source schedule definition に対応する。

```text
required_duration_ms
generation { kind, at, weekday_mask, excluded_dates, offset_min }
window { start_offset_ms, end_offset_ms }
split_policy { kind }
priority
```

図の主例は次の意味を持つ。

- `generation.kind: 1` と `weekday_mask: Tue|Thu` は繰り返し発生を表す
- `window +10..+70 min` は nominal time からの相対配置可能帯を表す
- `required_duration_ms: 1800000` は30分の必要時間を表す
- `split_policy.kind: 0` は分割しないことを表す
- priorityとhorizonは競合とmaterializationの境界に関わる

図の下部は主例ではなく、検証済みT06 evidenceの独立した explicit-window example である。

- 入力: `required_duration_ms: 1800000`、`generation.kind: 0`、`at: 2026-11-13T12:15:00Z`、`window: 0..1800000 ms`
- 出力: occurrence window `2026-11-13T12:15:00Z`〜`2026-11-13T12:45:00Z`
- 出力: placement start/end も同じ30分、`split_index: 0`、`split_count: 1`、`closed: false`

参照 evidence: `tastile-core/docs/evidence/2026-11-13-t06-e2e/rerun-1656e47/run-02/04-explicit-source-detail.json`

### 時間構造の解決と未配置

`resolution-placement` は v1 resolution pipeline を圧縮して示す。

1. 基準定義を読む
2. 有効なChangeSetを収集する
3. layer / rank / ID順に並べる
4. ChangeOperationをKeyごとにまとめる
5. Parameter Registryの規則でKeyを解決する
6. Plan / Span / Insideへ復元する
7. 全体不変条件を検証する
8. `state`、`violations`、`resolutionHash`を生成する

土曜の例は capacity failure を示す。

```text
180分のcandidate window − 150分のfixed commitment = 30分available
45分required > 30分available
```

図の output shape はCore APIの unplaced/blocked occurrence shapeに対応する。

```text
reason
required_duration_ms
available_duration_ms
blocked_at
conflicting_source_tile_id
```

`INSUFFICIENT_CAPACITY`、`LIMIT_CONFLICT`、`PRIORITY_TIE_CONFLICT` の数値語彙は v1 APIの公開契約である。AT-151/152では `PRIORITY_TIE_CONFLICT` が数値2として返り、勝った peer の `conflicting_source_tile_id` が read model / command response に出ることを確認している。土曜例の `null` は peer競合ではなく容量不足を意味する specification-shaped value である。

### 実行事実と調整

`execution-adjustment` は計画と事実を別オブジェクトとして扱う。

- plan: 木曜19:00〜20:30の90分
- fact: 19:12開始、19:35暂停、19:45再開、20:32終了
- active time: 23分+47分=70分
- remaining: 90−70=20分
- future: 20分carry + 金曜元来の90分 = 110分
- split: 60分+50分。各区画は45〜90分の制約内

下部の lifecycle evidence はT08で検証された start / pause / resume / finish / reload の一事例である。実行IDが pause/resume/reload で変わらず、finish後に `state=2`、`finish_kind=0` となったことが確認済みのCore evidenceである。図はその事実を用いるが、UIの履歴表示が既に完成しているとは主張しない。

参照 evidence: `tastile-core/docs/evidence/2026-11-13-t08-fresh-db/head-7e22029/README.md`

### Backend構造

`backend-structure` は `crates-v1` の責務境界を示す。

- clients: Web / Android / Desktop / CLI。宣言、実行操作、read model / syncの利用面
- api crate: transport、validation、scope、command envelope、read model endpoint
- domain crate: source schedule、materialization、resolver、execution runtime、flow/decision
- storage + PostgreSQL: canonical facts、domain events、outbox
- worker crate: bounded asynchronous passes、due work、prompts / notifications

command envelopeの形は `expectedRevision`、`idempotencyKey`、`occurredAt`、`payload`、resultの `APPLIED / ALREADY_APPLIED / ACCEPTED`、errorの numeric kindと `violations[]` を示す。図ではschemaを点線でAPI経路へ関連づけ、schema自体がactorとして動くように見せない。

CoreだけがEffectiveを導出し、clientは画面用に再計算しない。read modelとsyncはcanonical factsの投影であり、client-side stateを正本にしない。

## 4. 参照した説明原理

第三者の説明箇所は表現原理の参照であり、図面や文言を複写したものではない。研究用に取得した画像・HTMLは `.tmp/backend-visual-references/` に置き、git管理対象にしていない。

| 参照 | 具体的な説明箇所 | 借用した原理 | Tastileでの置換 |
| --- | --- | --- | --- |
| [Inngest `step.run`](https://www.inngest.com/docs/durable-execution/primitives/step-run) | durable stepがretry・保存結果・副作用境界を持つ説明 | 組合せ可能なprimitiveと作用を分解する | SourceTileの generation/window/duration/split/priority を入力primitiveとして分解 |
| [OR-Tools Job Shop](https://developers.google.com/optimization/scheduling/job_shop) / [Scheduling overview](https://developers.google.com/optimization/scheduling) | 時間資源と区間制約を持つscheduleを具体解として説明する | 色、時間尺度、区間長から解を読む | fixed commitment、candidate window、remaining capacity、generated placementを同じ時間尺度へ置く |
| [Temporal Saga Pattern](https://docs.temporal.io/design-patterns/saga-pattern) | 正常系、失敗、補償、処理境界を段階的に説明する | 現象・イベント・処理境界を分ける | planとexecution facts、API/domain/storage/workerの責務を分離する |
| [Timefold Score Analysis](https://docs.timefold.ai/timefold-solver/latest/constraints-and-score/understanding-the-score) / [Constraints and score overview](https://docs.timefold.ai/timefold-solver/latest/constraints-and-score/overview) | scoreを分解し、どの制約が破られたかを説明する | 制約、解、解けない理由、変更応答を正直に見せる | 未配置理由、required/available duration、失敗語彙、ユーザー判断を明示する |

## 5. 正直さの境界

- 図中の生活例は specification-shaped example であり、実顧客データではない
- T06/T08の引用はCore evidenceに存在する入出力である
- 図はsolver性能、最適性、レイテンシ、収益性を証明しない
- 図は現行フロントエンドの画面到達範囲を示さない
- 未実装のUIや公開提供済み機能を、図の存在だけで主張しない
- 第三者参照は原理の出典リンクに限定し、画像や図面を再配布しない

## 6. 再現方法

```bash
bun docs/design/backend-concept-2026-12/src/render-backend-visuals.mjs
```

SVGとPNGを `out/` へ生成する。編集可能な正本は `src/render-backend-visuals.mjs` であり、生成SVG/PNGはレビュー用の描画結果としてgit管理する。ローカルのPlaywright Chromiumパスがある場合はそれを使い、ない場合はPlaywrightが解決するbrowserを使う。
