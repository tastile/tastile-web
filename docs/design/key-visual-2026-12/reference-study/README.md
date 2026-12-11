# Reference-based key visual study — 2026-12

このディレクトリは、PR #331 review `6293525227` と全面改訂済み #328 に基づく作り直しである。D4 Execution Spiral は不採用とし、暗い同心円や注釈中心の模式図には戻らない。Web実装、サイト全体への展開、#329への反映、統合は行わない。

**現在有効な比較選定は [`direction-studies.md`](direction-studies.md) である。** Execution Window は最終採用候補ではなく、Tiimo / Things / Final Cut Pro の表現を混成した先行探索として残す。最新の制作工程では、3つの参照元それぞれに直接対応する3系統のスタディを独立に比較する。

前回の先行探索として残る Execution Window:

![Execution Window](candidates/candidate-execution-window.png)

## 成果物の見方

- `references/`: 指定された参考作品の調査用複製と、比較用に1440×900へ正規化した画像
- `candidates/`: 参照準拠スタディ3点と、そこから発展させたTastile独自候補2点
- `comparisons/`: 参照作品・スタディ・独自候補・Structured baselineの同縮尺比較
- `independent-review.md`: 初見評価と製品適合評価の原文
- `src/render-reference-study.mjs`: 候補・比較画像の再現スクリプト

第三者の参照画像は、指定された比較研究のためだけに置く内部資料であり、Tastileの公開資産や最終キービジュアルへ流用しない。Tastile側の画像は仕様に基づく合成モデルであり、製品画面のスクリーンショット、実エンジンの計測結果、顧客データ、一般提供中のUIではない。

## 固定参照と読み取った表現原理

| 参照 | 対象箇所 | 実物から読み取った原理 | Tastileへの変換 |
| --- | --- | --- | --- |
| Tiimo — [公式キービジュアル](https://cdn.prod.website-files.com/64786b619e5c33d650d5499e/6a2675589e3530f027664648_wwdc26_front_website.png), [product/focus](https://www.tiimoapp.com/product/focus) | 複数端末を重ねたhero。中央は `Do laundry`、残り時間、進捗、開始操作 | 実行中の一件が最前面で最大。背後の予定・入力画面は小さく欠け、主従が一目で分かる。具体的な対象と一つの操作が先に来る | 中央を現在の行動にする。背後へ生活要求と時間構造を置く。ただし円形タイマーを主役にするとfocus timerへ読み寄るため、独自候補では計画・実績の横方向の時間軸を主役へ換える |
| Things — [Meet Things](https://culturedcode.com/things/2024-01-20/images/meettheallnewthings2-io75.jpg), [機能コラージュ](https://culturedcode.com/things/2024-01-20/images/whatsnew-collage-io60.png) | 白地に大きく切り取られた傾いたUI、浅い影、少数の意味色 | UIを説明図へ縮小せず、広告写真の被写体として大きく扱う。全機能を収めず、細部は欠ける。余白と影がソフトウェアに物質感を与える | Tastileの画面を大きな物体として扱う。ただし見せるのは曜日カードではなく、現在の実行、実績、制約、未来調整がつながる面に限定する |
| Final Cut Pro — [Magnetic Timeline](https://support.apple.com/guide/final-cut-pro/intro-to-the-magnetic-timeline-verb8fcfc133/12.4/mac/26.6), [Connect clips](https://support.apple.com/guide/final-cut-pro/connect-clips-ver7a77ef9e/mac), [指定画像](https://help.apple.com/assets/64FFB258AE78C91D760CB66A/64FFB25D3DC7043983057480/en_US/b2e12b6f808d5df98ebaa43d09163749.png) | 主ストーリーライン、上下の接続クリップ、接続点、時間長を持つ矩形 | 時間の長さが矩形の幅に出る。上下関係と接続点が、離れた素材の依存関係を文章なしで示す | 映像編集UIやサムネイルは借りない。計画・観測実行・固定容量・未来配置を横方向の時間関係として接続する。観測実行は現在までで止め、未来を実績のように見せない |
| Structured — [公式サイト](https://structured.app/), [App Store](https://apps.apple.com/us/app/structured-daily-planner-todo/id1499198946) | 日常活動を時刻順に並べるtimeline。具体名とアイコン、色分けされた連続する一日 | 美しい一日の予定表として即座に読める。具体性と親しみは強いが、Tastileの差別化にはならない。Structuredにも自動再配置・繰り返し・focus timerがある | 「見やすい予定表」では棄却する。Tastile側は一日の予定ではなく、進行中の行動、守られた実績、動かせない制約、未来の再配置、人へ返る判断を主役にする |

## 参照準拠スタディ

| スタディ | 同縮尺比較 | 得られた知見 | 残る問題 |
| --- | --- | --- | --- |
| [Tiimo study](candidates/study-tiimo.png) | [reference vs study](comparisons/compare-tiimo-study.png) | 中央の実行画面、背面の補助画面、端末の重なりによって「いまやる一件」を主役にできる。Tastileでは背面に生活要求と時間構造を置ける | Tiimoの主役である大きな残り時間表示を移すと、execution controlではなくfocus timerに見える。この構図のまま採用しない |
| [Things study](candidates/study-things.png) | [reference vs study](comparisons/compare-things-study.png) | 大きく切り取られた傾いたUIは、ソフトウェアを説明資料ではなく欲望の対象として見せる。白地・影・少量の意味色が有効 | この形式は製品画面の中身が弱いと generic SaaS dashboard になる。Tastile独自の時間関係が主役にならなければ採用できない |
| [Connected-time study](candidates/study-fcp-connected-time.png) | [reference vs study](comparisons/compare-fcp-study.png) | 計画と観測実行を別レーンに置くと、中断が予定の上書きではなく事実として残る。未来配置を接続クリップにすると、移動しても関係が残る | 暗い図版と説明見出しを強めると、不採用になったD4の抽象模式図へ逆戻りする。最終候補へは局所表現だけを移す |

## 独自候補の比較

![Original candidate comparison](comparisons/compare-original-candidates.png)

### Execution Window

![Execution Window evolution](comparisons/compare-evolution-execution-window.png)

中央の白い実行カードを、過去の実行実績と調整後の未来をつなぐ時間リボンが貫く。カード内の小さな時間軸は、19:00–20:30の計画、19:05の開始、19:35–19:45の中断、19:52の現在位置を示す。右側では残りのレポートが金曜19:00の調整後配置へ接続され、黄色い判断カードが用事の期限超過と `defer errands / change report` の選択を示す。グレー片は固定制約と保護された睡眠を示す。

この候補は、Tiimoの「実行中の一件を主役にする」、Thingsの「UIを物体として見せる」、Final Cut Proの「時間関係を接続して見せる」を一つの構図へ変換している。Structuredの縦型の一日予定表とは、最初に見る対象が異なる。

### Product Crop

![Product Crop evolution](comparisons/compare-evolution-product-crop.png)

Thingsの広告写真に近い、大きく傾いたUI crop。視覚的な迫力はあるが、曜日カードが大きく、初見では週間タスク管理または予定表に読める。Tastile固有の実行制御よりも画面の器が先に立つため、主候補にはしない。大きなcrop、浅い傾き、余白の使い方だけは今後の展開で借用できる。

### Structured baselineとの差

![Structured baseline comparison](comparisons/compare-structured-baseline.png)

Structuredは、日付を選び、その日の活動を縦の時刻順に読む。Execution Windowは、進行中の行動から始まり、左に観測された実行、右に調整後の配置と人の判断が続く。この視線順の違いが、単なる美しい予定表との差別化である。

## 独立批評と修正

独立批評の原文は [independent-review.md](independent-review.md) に残す。AIレビューだけで採用を確定せず、参照作品との同縮尺比較、Structured baselineとの差、画面上で追える関係を人間が確認するための材料として扱う。

批評で出た主要な問題と対応:

1. 初版は中央の残り時間と `Pause` / `Finish` が強く、focus timerに見えた。円形タイマーをやめ、計画・実績・中断を示す横方向のsession mapへ換えた。
2. 実行リボンと中央カード内の時間軸が分断されていた。両者の高さをそろえ、左右へ同じ時間の流れとして抜ける構図へ修正した。
3. 残作業の移動元と移動先が見えなかった。現在カードの右端から `remaining report` へ青い接続線を引いた。
4. 人の判断の理由が見えなかった。黄色い判断カード内に、用事が期限境界を越える小さな競合表示と、実際の選択肢を置いた。
5. 固定制約が見えなかった。グレー片を時間リボン上へ明示した。

## 先行探索の採用判断 — 3系統比較へ置き換え

このファイルだけを読んだ段階では、Execution Windowを人間レビューへ進める主候補とした。しかし最新指示により、Execution Windowは最終採用候補として扱わない。混成案を先に選ぶのではなく、Tiimo / Things / Final Cut Proそれぞれへ直接対応する3系統を [`direction-studies.md`](direction-studies.md) で比較する。以下は先行探索で得られた判断材料であり、現行の採用判断ではない。

- 参考作品の名前だけでなく、Tiimo・Things・Final Cut Proの構図原理をスタディ経由で変換している
- Structuredの一日予定表とは、主役と視線順が異なる
- 文章の説明なしでも、現在の行動から中断の実績、未来の再配置、人の判断へ視線が移る構造を持つ
- 既存の三列説明ダッシュボードやD4の同心円へ戻らず、具象的なUIオブジェクトと時間構造で成立している

残る限界も採用判断の一部として記録する。初見評価では中央カードだけを見るとまだfocus timerに寄って読める。黄色い判断カード内の赤線には時刻ラベルがなく、期限超過の意味と二択それぞれが動かす対象は、最終版でも完全には読み取れなかった。外部リボンは実時間比例の定規ではなく、日をまたぐ関係を圧縮したキービジュアルである。最終採用前には、人間のレビューで「赤線は何の境界か」「なぜ残りが金曜に置かれたのか」「どちらを選ぶと何が動き、何が守られるのか」を画像だけから読めるか確認する必要がある。

## 合成データと検証境界

画像内の時刻は、この制作例の内部で一貫している。木曜19:00–20:30の計画、19:05開始、19:35–19:45中断、19:52現在、現在セッション内の残り38分、累積活動37分という関係である。#327で指摘された公開fixtureの4時間・65分・土曜容量の不整合はここでは解決しておらず、この候補はそのfixtureの検証結果として扱わない。

再現手順:

```sh
PATH="$HOME/.bun/bin:$PATH" bun docs/design/key-visual-2026-12/reference-study/src/render-reference-study.mjs
```
