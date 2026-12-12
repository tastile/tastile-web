# Backend concept visuals — 2026-12

Tastileの概念とCore/backendの処理能力を、フロントエンド画面に依存せず説明するための公開図版セット。対象はUIではなく意味構造である。現行UIのcaptureや合成ではなく、Coreのモデル、公開派生シナリオ、検証済みAPI入出力から編集可能なSVG/PNGとして制作した。

## 制作物

| 図版 | 役割 |
| --- | --- |
| ![concept overview](out/concept-overview.png) | 宣言、時間構造、保護時間、未配置、実行後の再評価を一つの製品概念として示す |
| ![declaration generation](out/declaration-generation.png) | SourceTile宣言からoccurrenceとplacementが生成される関係を示す |
| ![resolution placement](out/resolution-placement.png) | 容量算術、不変条件、未配置理由を含む時間構造の解決を示す |
| ![execution adjustment](out/execution-adjustment.png) | 実行の事実を残したまま未来の配置を再構成する境界を示す |
| ![backend structure](out/backend-structure.png) | client/API/domain/storage/workerの責務境界を示す |

編集可能な正本は `src/render-backend-visuals.mjs`。生成済みのSVGとPNGは `out/` にある。意味論、入力、出力、参照根拠は `evidence-map.md` にまとめた。

## 表現原理

このセットは次の説明方式を参照している。第三者の図面は複写せず、原理だけをTastileの語彙へ置き換えた。

- Inngest: durable stepの説明から、組合せ可能なprimitiveと作用の分解
- OR-Tools: scheduling exampleから、色・時間尺度・区間長による具体解の提示
- Temporal: Saga / distributed processの説明から、現象・イベント・処理境界の分離
- Timefold: score analysisから、制約、解、解けない理由、変更応答の開示

原参照リンクとTastileへの置換関係は `evidence-map.md` の「参照した説明原理」に記録した。研究用に一時取得した第三者素材は `.tmp/backend-visual-references/` に限り、git管理対象にしていない。

## 独立批評と修正

独立レビューは2段階で行った。初回は制作意図を伏せた cold review、次に制作契約を開示した specification-fit review、最後に公開ブロッカー修正後の確認である。

- cold reviewでは、概念図の文字欠け・低コントラスト、実行調整図の算段不足、宣言生成図の検証例と主例の混同が指摘された
- specification-fit reviewでは、概念図のSAT注記衝突と `language 30` の色規則不一致が公開ブロッカーとして残った
- 最終版では両方を修正し、最終確認は「公開ブロッカーは残っていません。5枚とも公開候補として採用可能です」だった

批評本文は `reviews/` に保存した。AIの採用判定だけを製品価値や購買意思の証明とはみなさない。ここでの採用は、公開図版として意味論と視覚表現が成立するかの判断である。

## 検証と再現

```bash
bun docs/design/backend-concept-2026-12/src/render-backend-visuals.mjs
```

実行すると5組のSVG/PNGを `out/` へ再生成する。制作時点ではこのコマンドがexit 0で完了し、`git diff --check` もexit 0だった。図版生成の検証であり、アプリ全体の品質ゲートやE2Eを代替しない。

## 公開上の境界

- 生活シナリオは `docs/product-public-model.md` に基づく specification-shaped example であり、顧客データではない
- T06/T08の引用はCore evidenceにある検証済み入出力である
- solver性能、最適性、運用SLA、一般提供状態をこの図版だけで主張しない
- 現行フロントエンドのUI露出を能力説明の上限にしない一方、未提供のUI機能を提供済みとは見せない
- #329への展開、README反映、サイト実装はこの制作セットの採用後に判断する
- 以前のフロントエンド capture / Product Hunt向け画面展示は今回の制作目的に合わないため、採用候補からは外した。過去の研究資料として `../key-visual-2026-12/` と `../ph-launch-2026-12/` に残し、履歴rewriteはしない
