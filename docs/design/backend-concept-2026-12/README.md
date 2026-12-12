# Backend concept visuals — 2026-12

Tastileの概念とCore/backendの処理能力を、フロントエンド画面に依存せず説明するための図版制作セットである。現在の制作対象は、更新された #328 が求める代表図1枚と能力図1枚である。先に作った5枚組は owner review `6311587872` で不採用となり、現行候補ではない。

## 現在の制作物

| 図版 | 役割 |
| --- | --- |
| ![concept overview v2](out/concept-overview-v2.png) | 生活要求の種類・総量・期間と、生成された配置・固定時間・配置不能が、同じ色と時間尺で追える代表図 |
| ![concept overview v2 diagnostic](out/concept-overview-v2-diagnostic.png) | 凡例とスケール注記を除いた診断版。対象名・時刻・数値は残している |
| ![execution adjustment v2](out/execution-adjustment-v2.png) | 計画、実行の事実、未実行量、未来の再構成を分け、観測済みの事実を移動しない能力図 |
| ![execution adjustment v2 diagnostic](out/execution-adjustment-v2-diagnostic.png) | 凡例とスケール注記を除いた診断版。行名・時刻・数値は残している |

編集可能な正本は `src/render-relation-visuals.mjs`、生成済みのSVG/PNGは `out/` にある。意味論、入力、視覚変数、参照比較は `evidence-map.md` にまとめた。

## 図に持たせた役割

図は説明文の代替ではなく、関係そのものを担う。色相は対象の同一性、塗りと模様は宣言・配置・固定・不足などの状態、水平長は分数、枠内位置は時刻、包含とbracketは量の構成、接続線は生成または繰り越しを表す。長文、API schema、検証証跡は図へ埋め込まず、このディレクトリの本文とCore docsへ残す。

診断版は全ラベルを消した画像ではない。曜日、対象名、時刻、分数を残し、説明用の凡例とスケール注記だけを外している。図の構造だけでどこまで関係を追えるかを比較するための材料である。

## 独立批評と修正

初回批評では、色規則が対象 identity と状態を分離できていないこと、`70` / `50` / `+20` の包含関係が数量と矛盾することが公開 blocker と指摘された。修正後の最終批評では、数量包含、色規則、bankの部分配置誤読、carried20の時刻区間誤読、report接続の追跡性が解消され、公開 blocker と major は残っていないと判定された。

- [初回批評](reviews/relation-visual-review-initial.md)
- [最終批評](reviews/relation-visual-review-final.md)

最終批評の結論は「**全体として採用。公開 blocker は残っていません。major 残存なし。悪化なし。**」である。残る minor は、縮小時の接続線の密集、bank比較棒のouter grouping、future側 `90` bracketの欠如、図ごとの30分尺の違い、診断版が完全な非文字診断ではないことである。

独立 child session の作成は organization quota により実行できなかったため、批評は実装者とは別の testing agent が行った。cold review を先に行い、その後に意味論と参照を開示している。無関係な人間レビューではないことは受入判断上の限界として扱う。

## 参照との実物比較

OR-Toolsの具体解、TemporalのEDA/Saga図、Inngestのstep説明、Timefoldの制約説明を実物で確認し、図形がデータ関係を担う原理だけを借用した。第三者画像やHTMLは研究用に `.tmp/backend-visual-references/` へ一時取得しただけで、git管理対象にも公開ツリーにも入れていない。参照ごとの観察とTastileへの置換は `evidence-map.md` に記録した。

## 検証と再現

```bash
bun docs/design/backend-concept-2026-12/src/render-relation-visuals.mjs
```

実行すると、現在の代表図・能力図と診断版のSVG/PNGを `out/` へ再生成する。制作時点ではこのコマンドがexit 0で完了し、生成PNGは1920×1080だった。図版生成の確認であり、アプリ全体の品質ゲートやE2Eを代替しない。

## 公開上の境界

- 生活シナリオは `docs/product-public-model.md` に基づく specification-shaped example であり、顧客データではない
- T06/T08のCore evidenceは実行モデルと入出力が存在する裏付けとして参照するが、図中の合成時刻そのものをsolver実測とは扱わない
- solver性能、最適性、運用SLA、一般提供状態をこの図版だけで主張しない
- 現行フロントエンドのUI露出を能力説明の上限にしない一方、未提供のUI機能を提供済みとは見せない
- 代表2図が成立するまで、残りの能力図、README、OG、#329へ展開しない

## 旧制作物

`out/concept-overview.png` などの旧5枚、`src/render-backend-visuals.mjs`、`evidence-map-v1-archive.md`、旧 `reviews/` は過去の制作記録として残している。言語情報へ依存する構成として不採用であり、現在の公開候補ではない。履歴rewriteは行わない。
