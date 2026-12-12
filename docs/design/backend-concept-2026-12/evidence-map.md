# Backend concept v2: 意味論・入力・視覚変数の根拠

この文書は、現在の代表図 `concept-overview-v2` と能力図 `execution-adjustment-v2` が、どのCore意味論と入力データに対応するかを示す。図は公開説明のための視覚資料であり、Coreの新しい仕様、solver性能、顧客実績を証明するものではない。

## 1. 使った公開派生シナリオ

図の生活ケースは [`docs/product-public-model.md`](../../product-public-model.md) に基づく specification-shaped example である。実顧客データではない。

- report: 合計240分、1区画45〜90分、期限は金曜23:59、高優先度
- language: 火曜・木曜07:10から30分
- bank/admin: 45分、土曜12:00まで、低優先度
- 平日の作業可能帯: 19:00〜22:00
- 初期配置: 水曜60分、木曜90分、金曜90分
- 木曜の実行: 19:12開始、19:35暂停、19:45再開、20:32終了。経過80分、稼働70分
- 金曜の残要求: 110分。60分+50分へ再構成する
- 土曜の固定所用: 09:00〜11:30。残り30分では45分のbank/adminを置けない

このケースを選んだのは、単発レポートだけでなく、反復生成・固定時間・容量不足・実行後調整を一つの生活構造として扱えるからである。

## 2. 視覚変数と意味の対応

| 視覚変数 | 意味 | 図での使用 |
| --- | --- | --- |
| 色相 | 対象の同一性 | report=青、language=緑、bank/admin=黄。状態色として青を使い回さない |
| 明度・彩度 | 宣言と配置の状態 | 薄いfill=declared、濃いfill=placedまたはfact |
| pattern | 固定・不足・繰り越しなどの特殊状態 | 灰hatch=fixed/pause、赤hatch=shortage、青hatch=carried quantity |
| 水平長 | 分数 | 各図内で同一の minute scale。conceptは1.5px/min、executionは4px/min |
| 枠内位置 | 時刻 | 曜日枠内で19:00、07:10、09:00などの位置を比例配置する |
| 包含・bracket | 量の構成 | `90=70+20`、`50=30+20`、`110=60+50` をbracketで表す |
| 接続線 | 生成または繰り越し | declared quantityからplacementへ、carried20からfutureへ向かう |
| axis break | 省略された時間 | Fri 22:00とFri 23:59の間は比例尺で描かず、二重斜線で断絶を示す |
| row分離 | 不変条件 | plan、fact、quantity、futureを分け、観測済みfactを移動しない |

文字は対象名、曜日、時刻、分数、状態を特定する短いラベルに限定している。API schema、長い説明、検証証跡は図へ入れず、この文書とCore docsへ置く。

## 3. concept-overview-v2 の対応

### report

宣言側の青い棒は総量240分を表し、内部の60/90/90は生成後の配置へ対応する量の分割である。配置側では、Wed60、Thu90、Fri90が同じ色と同じminute scaleで evening window 内に置かれる。期限はFri 23:59だが、作業可能帯は22:00までなので、その間はaxis breakで省略する。

Core意味論では、これはSourceが要求量・条件・期間を持ち、Occurrence/Placementとして具体化される関係に対応する。図は初期配置を示し、solverが常に最適解を返すとは主張しない。

### language

宣言側の2つの同形ブロックは、 Tue/Thu に反復する30分の要求を表す。配置側では07:00枠内で07:10にoffsetされた同形同色の30分blockが2回現れる。反復規則から複数のoccurrenceが生成されることを、形と反復位置で示している。API語彙は図へ入れない。

### bank/admin

Sat 09:00〜12:00の枠内では、09:00〜11:30のfixed commitmentが150分を占有し、残りは30分である。下部の比較棒は45分要求をamber outlineで示し、利用可能な30分と不足する15分を同じminute scaleで並べる。黄色いplaced fillを使わないのは、30分だけが実際に配置されたと誤読させないためである。

Core意味論では、required duration が available duration を超えた場合に未配置として扱う関係に対応する。図は配置不能の理由を視覚化するが、失敗理由enumやJSON schemaは図へ入れず、Core API docsへ残す。

## 4. execution-adjustment-v2 の対応

### plan / fact / quantity / future

- plan行: ThuとFriに同じ90分の配置があった
- fact行: Thuは19:12〜19:35の23分、10分のpause、19:45〜20:32の47分を観測した。`23+47=70`
- quantity lane: 時刻位置から独立した作業量として `70+20=90` を示し、未実行20を分離する
- future行: 金曜の元の90に未実行20が加わり、全体110分となる。再構成後は `60+50` であり、50の内側は `30+20` である

この構図は、実行済みの事実を改ざんせず、未実行部分だけを未来へ繰り越すCoreの境界を示す。観測済みのpauseや終了時刻は移動しない。carried20は量なので、Thuの時間frameから外したquantity laneに置いている。

### 検証済みevidenceとの関係

T08 evidenceでは、Core上でstart / pause / resume / finish / reloadの実行ライフサイクルが検証され、pause/resume/reloadで実行IDが変わらず、finish後に `state=2`、`finish_kind=0` となった。この検証結果は、planとexecution factを分離して記録できるCore実装が存在する裏付けである。図中の合成時刻そのものをsolver実測として扱うものではない。

参照: `tastile-core/docs/evidence/2026-11-13-t08-fresh-db/head-7e22029/README.md`

T06 evidenceでは、explicit windowを持つ30分のsourceが30分のoccurrenceとplacementになる入出力が確認されている。この検証結果は、宣言から時間区間が具体化されるCore入出力の裏付けである。languageの反復例そのものをsolver実測として扱うものではない。

参照: `tastile-core/docs/evidence/2026-11-13-t06-e2e/rerun-1656e47/run-02/04-explicit-source-detail.json`

## 5. 参照作品との実物比較

| 参照 | 実物から借りた原理 | v2での置換 | 混ぜないもの |
| --- | --- | --- | --- |
| [OR-Tools Job Shop](https://developers.google.com/optimization/scheduling/job_shop) | 色・位置・長さが解そのものを担う。連続した時間尺度で区間を比較する | report、language、bankの分数を同一minute scaleで描き、量の保存と不足を長さで示す | OR-Toolsのmachine/job構造、solverアルゴリズム、最適化性能の主張 |
| [Temporal EDA / Saga](https://temporal.io/product) / [Saga pattern](https://docs.temporal.io/design-patterns/saga-pattern) | 現象・イベント・処理・補償を行や色で分け、対応関係を追えるようにする | plan/fact/quantity/futureを分離し、factを保ったままfutureだけを再構成する | Temporalのreplay、耐障害性、SAGAそのものをTastileが提供するという主張 |
| [Inngest durable execution / steps](https://www.inngest.com/platform/durable-execution) | 組合せ可能なprimitiveと作用を分解して説明する | generation、期限、反復、分割、実行記録を独立した視覚変数へ分解する | Inngestのコード記法、step retry semantics、そのままのUI表現 |
| [Timefold constraint optimization / explainability](https://timefold.ai/constraint-optimization) | 制約、解、解けない理由を利用者の問題へ接続する | bank/adminのrequired45、available30、shortage15を同じ尺度で示す | Timefoldのscore体系、制約最適化エンジンの同等性主張 |

研究用に参照画像とHTMLを `.tmp/backend-visual-references/` へ一時取得し、実寸で比較した。第三者素材はgit管理対象にせず、公開図へ複写していない。

## 6. 独立批評の証拠

- [初回批評](reviews/relation-visual-review-initial.md): 色規則と数量包含を公開 blocker、接続追跡・時間省略・bank誤読などをmajorとして指摘
- [最終批評](reviews/relation-visual-review-final.md): blockerとmajorの解消を確認し、「全体として採用。公開 blocker は残っていません。major 残存なし。悪化なし。」と判定

最終批評でも minor は残る。縮小時のreport接続線の密集、bank比較棒のouter grouping、future側 `90` bracketの欠如、図ごとの30分尺の違い、診断版が完全な非文字診断ではないことである。これらは採用後の次回修正候補であり、既存Passを根拠に採用したわけではない。

## 7. 再現方法

```bash
bun docs/design/backend-concept-2026-12/src/render-relation-visuals.mjs
```

実行すると4組のSVG/PNGを `out/` へ生成する。編集可能な正本は `src/render-relation-visuals.mjs` であり、生成SVG/PNGはレビュー用の描画結果としてgit管理する。図版生成の確認であり、アプリ全体の品質ゲートやE2Eを代替しない。
