# Three direct-reference direction studies — 2026-12

このファイルは、Execution Windowを最終採用候補として扱わず、Tiimo / Things / Final Cut Proそれぞれへ直接対応する3系統のTastile構図を比較するための記録である。#329への展開、Web実装、README反映、重い検証は行わない。

比較対象はすべて1440×900へ正規化し、同じ表示縮尺で並べている。第三者の参照画像は指定比較研究のための内部資料であり、最終公開資産へ流用しない。Tastile側の画像は仕様に基づく合成モデルであり、製品スクリーンショット・実測結果・顧客データ・一般提供UIではない。

## 3系統の同縮尺比較

![Three direct-reference directions](comparisons/compare-directions.png)

## 系統ごとの参照・借用原理・置換理由

| 系統 | 参照との同縮尺比較 | 借用した表現原理 | Tastileへ置換した理由 |
| --- | --- | --- | --- |
| Tiimo line — [execution anchor](directions/direction-tiimo-execution-anchor.png) | [compare](comparisons/compare-direction-tiimo.png) | 実行中の一件を中央・最前面・最大に置き、入力や補助情報を背後の画面へ退ける。暗い実行画面を明るい情報画面で挟み、主従を即座に作る | 円形カウントダウンをそのまま借りるとfocus timerになるため、中央には計画・観測実行・中断・残りを示す横方向のsession mapを置いた。左右にはTastile固有の生活要求・保護時間・未来配置・人の判断を置く |
| Things line — [execution object](directions/direction-things-execution-object.png) | [compare](comparisons/compare-direction-things.png) | 白い余白の上で、ソフトウェアを大きく切り取った広告物体として扱う。浅い傾き、影、少ない意味色で操作感と品質を見せる | 予定表やタスク一覧ではなく、PLANとFACTを分けたcontinuous-time workspaceを大きく見せる。美しいプランナーに見える場合は棄却条件に従って落とす |
| Final Cut Pro line — [connected structure](directions/direction-fcp-connected-structure.png) | [compare](comparisons/compare-direction-fcp.png) | 主ストーリーライン、接続クリップ、接続点、現在線、幅を持つ時間ブロックで、移動後も関係が残ることを文章なしで示す | 映像編集UIは借りず、planned session、remaining report、fixed capacity、observed execution、human choiceへ置き換える。Tastileの本質である時間構造と実行事実の保護を最も直接に試す系統 |

## Structured baselineとの差

![Structured baseline vs three directions](comparisons/compare-directions-structured.png)

Structuredは、選んだ一日を縦の時刻順で読む美しいdaily plannerである。3系統はいずれも一日の予定表ではなく、実行中の行動、計画と観測実行の分離、未来配置、固定制約、人の判断を主役にする。ただし、初見で「きれいなプランナー」または「focus timer」に見える系統は、実際の意味が正しくても棄却する。

## 独立批評

独立批評の原文は [`direction-independent-review.md`](direction-independent-review.md) に記録する。批評はAIだけで採用を確定するためではなく、参照作品との同縮尺比較と画面上の具体的証拠を人間が検査するための材料である。

## 各系統のスタディ画像

### Tiimo line — execution anchor

![Tiimo direct-reference direction](directions/direction-tiimo-execution-anchor.png)

### Things line — execution object

![Things direct-reference direction](directions/direction-things-execution-object.png)

### Final Cut Pro line — connected structure

![Final Cut Pro direct-reference direction](directions/direction-fcp-connected-structure.png)

## 採否判断

判断基準は次の通りである。

- 参照元の具体的な構図原理が、名前の引用ではなく画面へ現れているか
- Tastile固有の「現在の実行 / 観測事実 / 未来調整 / 制約 / 人の判断」が説明文なしで追えるか
- Structuredの美しい予定表と見分けられるか
- focus timerに見えないか
- 曜日や日付をまたぐ時間構造を、誤解される形で偽っていないか

### Tiimo line — 棄却

中央に `38m remains`、`Pause`、`Finish` が集まり、独立初見批評でもフォーカスタイマーに見えると判断された。指定条件の「focus timer に見える案は落とす」に該当するため棄却する。借用できたのは、現在の行動を一件だけ最前面に置く主従構成である。必要なら別系統の現在行動カードへ原理だけを引き継ぐ。

### Things line — 棄却

PLAN / FACT の分離は読めるが、白い余白、斜め切り取り、整ったタスク詳細画面が先行し、独立初見批評できれいなプランナーに見えると判断された。指定条件の「美しい予定表に見える案は落とす」に該当するため棄却する。借用できたのは、現在の行動を画面上段へ明確に置く優先順位である。

### Final Cut Pro line — 人間レビュー第一候補として採用

接続クリップの原理を、planned session末尾の15分 overflow から remaining report への接続へ置き換えた。fixed capacityが20:30で終わるため、overflowが翌日へ移る理由が画面内に成立する。観測実行は19:52現在線で止まり、sleep / Sat capacityは独立した固定制約として残る。human choiceはreportと無理に因果づけず、Sat容量超過への人の判断として表現している。

独立批評では、cold reviewが「初見では進行中の作業と予定の組み直しを扱うタイムラインツールに見えます。判定は採用です」と判断し、product/reference-fit reviewも「人間レビューに進める第一候補」と判定した。Structuredとの同縮尺比較でも、縦の美しい予定列ではなく、実績を止める現在線、翌日への接続、固定容量、人の判断が主役になる。

残る限界は、`15m projected overflow` が20:15–20:30の時間帯そのものを移すようにも見える点である。人間レビューでは「20:30までに収まらない15分」と初見で読めるかを確認する。AIレビューだけで最終公開資産へ確定せず、この構図を第一候補として人間が検査する。

## 再現手順

```sh
PATH="$HOME/.bun/bin:$PATH" bun docs/design/key-visual-2026-12/reference-study/src/render-direction-studies.mjs
```
