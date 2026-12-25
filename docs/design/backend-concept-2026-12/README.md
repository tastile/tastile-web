# Backend concept explanation units — 2026-12

Tastileの概念とCore/backendの処理能力を、フロントエンド画面に依存せず説明するための制作セットである。現在の制作対象は、更新された #328 が求める代表説明と一つの実行能力説明である。旧v2の画像は研究記録として残すが、owner review `6311916303` により採用候補ではない。

## 現在の制作物

実際の閲覧状態は `out/explanation/units.html` である。画像単体ではなく、見出し、具体的な問い、視覚、局所注釈、結果の意味を一つの説明単位として構成している。

| 説明単位 | 実ブラウザ確認 | 役割 |
| --- | --- | --- |
| 代表説明 | ![代表説明](out/explanation/unitConcept.webp) | 利用者が予定を直接登録するのではなく、生活要求と条件を宣言し、Coreが発生・配置・保護・置けない理由を返すことを示す |
| 実行能力説明 | ![実行能力説明](out/explanation/unitExecution.webp) | 実行の事実を上書きせず、実働量と未充足を導出し、不足の扱いを利用者の判断へ返すことを示す |
| 全ページ | ![全ページ](out/explanation/unitsFull.webp) | 2つの説明単位を連続した閲覧状態で確認するためのレンダー |

編集可能な正本は `src/renderExplanationUnits.mjs`、Core意味論・入力・参照比較は `evidence-map.md`、独立批評は `reviews/explanation-units-review.md` にある。

## 説明の組み立て

各単位は次の順で読めるように作った。

1. 見出しが説明対象を示す
2. 問いが具体的な生活入力を示す
3. 図が量・時間・対応・状態遷移を示す
4. 局所注釈がfixture性、非唯一性、優先度の範囲、判断境界を示す
5. 短い本文が入力、Coreの作用、利用者へ残る判断を補う

図は長文やAPI schemaを箱に入れたものではなく、色相で宣言の同一性、水平長で分数、枠内位置で時刻、lane分離でplan/fact/evaluationの違いを表す。詳細な用語と検証証跡は図へ入れず、`evidence-map.md` とCore docsへ分離した。

## 独立批評と修正

初見評価では、宣言→Core配置と実行後の判断返却は読めた一方、report配分の選択理由、優先度の因果、実行イベントの入力元、判断後の還流が不足すると指摘された。これを受け、配置例の非唯一性、優先度の作用範囲、clientイベント、判断が新しい宣言・変更として戻る境界を追加した。

再評価ではbank接続線がfixed区間へ誤接続するように見えるmajorが残ったため、線を比較棒の下側へ迂回させた。最終確認では blocker / major は残らず、「人間レビューへ提出できる」と判定された。AI reviewerの判定は採用証明にしない。

- [独立批評と修正結果](reviews/explanation-units-review.md)
- [Core意味論・入力・参照比較](evidence-map.md)

## 参照との実物比較

OR-Tools Job Shop、Temporal EDA/Saga、Inngest durable execution、Timefold constraint optimization / explainabilityの実物を確認し、説明順序と情報量も含めて比較した。第三者素材は研究用の一時取得に留め、git管理や公開図への複写はしていない。借用した原理とTastileへの置換は `evidence-map.md` に記録した。

## 検証と再現

```bash
bun docs/design/backend-concept-2026-12/src/renderExplanationUnits.mjs
```

実行すると `out/explanation/units.html`、2つの説明単位画像、全ページ画像を再生成する。制作時点ではこのコマンドがexit 0で完了し、実ブラウザ表示を独立批評で確認した。図版生成の確認であり、アプリ全体の品質ゲートやE2Eを代替しない。

## 公開上の境界

- 生活シナリオは合成fixtureであり、顧客データではない
- `Wed60 / Thu90 / Fri90` は制約を満たす配置例であり、唯一解、最適解、実測solver出力ではない
- T06/T08のCore evidenceは機構と入出力の裏付けとして参照するが、図中の合成時刻そのものを実測とは扱わない
- 木曜20:32以降の空きから20分を自動で翌日へ繰り越す図は、Core仕様上の根拠を示せないため採用しない
- solver性能、最適性、運用SLA、一般提供状態をこの資料だけで主張しない
- 現行フロントエンドのUI露出を能力説明の上限にしない一方、未提供UIを提供済みとは見せない
- 代表2説明が成立するまで、残り図版、README、OG、#329へ展開しない

## 旧制作物

`out/concepts/conceptOverviewV2.webp`、`out/execution/adjustmentV2.webp`、`src/renderRelationVisuals.mjs`、`evidence-map-v2-archive.md` は研究記録として残している。旧v2は視覚符号化の改善材料にはなったが、説明単位としては不採用である。さらに古い5枚組と `evidence-map-v1-archive.md` も公開候補ではない。履歴rewriteは行わない。
