# Product Hunt launch image study — 2026-12

**このディレクトリは過去の研究資料として保持している。現在の提出方向ではなく、PR #331 review `6307794274` 以降の正本は [`../backend-concept-2026-12/`](../backend-concept-2026-12/README.md) である。**

このディレクトリは、全面改訂済み #328 と PR #331 review `6304007393` に基づく制作物である。Product Hunt の指定参照を制作基準に使い、実際のTastileクライアント面から代表画像1枚と具体機能ギャラリー3枚を作る。過去のAI生成コンセプトアート、模式図、価値コピー候補は採用候補にしない。#329、README、Webサイトへの展開は行わない。

## 最終制作物

![代表画像](final/representative-main.png)

![生活上の条件が時間構造になる様子](final/gallery-01-time-structure.png)

![現在の活動と実行事実](final/gallery-02-execution-facts.png)

![未来の調整と人の判断](final/gallery-03-adjustment-decision.png)

## 指定参照と用途

| 参照 | 用途 | 原参照 |
| --- | --- | --- |
| PH01 Griply | 代表画像の主構図。デスクトップ画面を大きく置き、モバイルを前面へ重ね、背景へ広がりを持たせる | https://ph-files.imgix.net/44a9658e-a764-400b-b9bc-eade48f8b50b.png |
| PH02 Amie | 局所機能を大きく切り出し、入力と結果の関係を見せる | https://ph-files.imgix.net/7e2eab47-741d-4f56-8900-d51ed28fcce5.png |
| PH03 Cron | 実用密度。操作対象が画面内に十分な数だけある状態を保つ | https://ph-files.imgix.net/40345375-b937-4dbe-b968-a08caab8c946.png |
| PH04 Screen Studio | 機能実演。操作入力、生成候補、採用/破棄の判断を一画面で追えるようにする | https://ph-files.imgix.net/6f59504b-ec57-4243-b12d-2628dd0f85e7.jpeg |

第三者画像は公開リポジトリへ残さない。比較は原参照リンクから一時取得し、ローカルの `.tmp/ph-launch-comparisons/` で同じ倍率に並べる。

## 素材の境界

画像内の画面は、Tastileの現行Reactクライアントをローカルで実描画したものである。バックエンド実データの代わりに、検証用の合成生活fixtureをブラウザ経路へ注入している。週表示、タスク一覧、recurring作成フォーム、実行バー、未着手promptの `Start now` / `Reschedule` / `Dismiss` は実クライアントの描画である。captureはdevice scale factor 2で取得し、拡大切り出しでも実UIの文字形状を保つようにした。promptの対象データとv2 schedulerの候補には、実エンジン計測の代わりに合成応答を使っている。実UIが候補リスト・`Adopt first candidate's time window`・`Discard` をどう表示するかを確認するためのものである。

したがって、これらは製品画面の見え方と情報関係の根拠にはなるが、実測性能、顧客データ、一般提供済みの自動化品質、支払意思の証明ではない。

## 制作内容

代表画像はPH01の主従構成を起点に、週全体を持つデスクトップ画面を主役、現在の実行と未着手promptを持つモバイル画面を副役にした。Tastile側では単なる予定表へ見えないよう、上部の `EXECUTING`、`Report`、残り時間、`Pause` / `Finish`、現在時刻線、モバイルの `Start now` / `Reschedule` / `Dismiss` が読める状態を優先した。

ギャラリーは次の3枚である。

1. `gallery-01-time-structure.png`: recurring作成フォームの daily / window + duration / 07:00–08:00 / 30 min と、週へ配置された `Language review` の関係を示す。
2. `gallery-02-execution-facts.png`: 週内の現在時刻線、`Report`、上部実行バー、未着手prompt、モバイルの実行対象と期限を示す。現在のクライアント公開面には、pause/finish後の実行履歴を週表示へ残す一覧表現がないため、この画像は「実行中の事実と次の判断」を示し、完了後の履歴を実績として主張しない。
3. `gallery-03-adjustment-decision.png`: 同じ入力から出た14件のv2候補、各候補時刻、採用/破棄の明示操作、採用後に07:10–07:40へ変わったフォームを示す。

休息や自由時間を作り物の予定で埋めていない。fixtureには仕事、通勤、昼食、語学レビュー、レポート、買い物、銀行用事、睡眠を含める。

## 同縮尺比較の方法

次を実行すると、指定参照を `.tmp/ph-launch-comparisons/` へ一時取得し、Tastile側最終画像と50%の同じ倍率で並べた `index.html` と先頭部スクリーンショット `top.png` を作る。

```sh
PATH="$HOME/.bun/bin:$PATH" bun docs/design/ph-launch-2026-12/src/compare-ph-launch-images.mjs
```

参照画像とTastile画像で元寸法が違う場合でも、倍率はどちらも50%で固定する。比較HTMLと参照複製は `.tmp` に限定し、gitへ入れない。

## 修正済みの具体差

制作中の実物比較と独立批評で出た問題へ、次の修正を入れた。

- 代表画像が午前中心で、実行中のレポートと現在線が主役から外れていた。夕方の週構造へ替え、上部実行バー、現在線、レポート配置、モバイル側の実行状態と未着手promptを同じ画面へ入れた。
- 代表画像で未着手promptがモバイル下端に埋もれていた。実UIから切り出したpromptカードを拡大表示し、`Start now` / `Reschedule` / `Dismiss` を読めるようにした。
- 代表画像で実行状態が端の細字に留まっていた。実UIの実行バーを現在線の近くへ拡大表示し、`EXECUTING`、`Report`、残り時間、`Pause` / `Finish` を同じ情報単位として見せた。拡大切り出しでは中央の空白だけを詰め、状態・時刻・操作の文言や順序は変えていない。
- gallery 1の矢印が紫の配置枠ではなく空白を指していた。`Language review` の行へ着地する位置へ修正した。
- gallery 2で現在線と実行中レポートの関係が弱かった。週表示を夕方まで送り、赤い現在線が `Report` を横切る実画面へ替えた。未開始promptが週表示の細部に埋もれていたため、実行バーの近くへ同じ実UIカードを拡大表示し、現在の実行から次の判断までを同じ視線で追えるようにした。
- gallery 3で候補を採用した結果が見えなかった。実UIで `Adopt` → confirm → applied まで操作し、07:10–07:40へ変わった採用後フォームを候補一覧と同じ画像へ入れた。
- 実行バーの切り出しに次行の文字と切れた操作ボタンが混ざっていた。高さ48pxへ限定し、gallery 2でも同じ拡大実行バーを使って `EXECUTING` / `Report` / 残り時間 / `Pause` / `Finish` を読める大きさへ修正した。
- recurring入力がweekly、週表示がdaily相当という矛盾があった。実装ではweeklyがv2評価非対応のため、daily入力へ戻し、土日の `Language review` もfixtureへ追加して矛盾を消した。
- v2候補が同じ07:10–07:40へ均一に並び、週内の07:00–08:00と対応しにくかった。日ごとに開始分を変え、07:00–08:00内へ収めた。
- モバイル画像がタブバー主体で、`Finish` が欠けていた。幅500pxで再取得し、リストとprompt操作を優先する切り出しへ替えた。
- gallery 1の注記が見えない睡眠を前提にしていた。画像内で追える仕事・通勤・用事へ限定した。
- 代表画像のfixture注記が白い画面にかかっていた。暗い背景上へ移した。

## 独立批評

独立批評はAIの採用証明に使わず、人間レビュー前の欠陥洗い出しに限定する。初見レビューと参照適合レビューの原文は `reviews/` に残す。参照適合レビューでは一度、代表画像・gallery 02・gallery 03の差し替えが求められた。修正後の実行状態に絞った批評では、gallery 02が先に採用され、代表画像は実行バーのさらなる拡大と高DPI化の後に採用された。原文は `reviews/execution-focused-review.md` にある。残る限界として、幅240pxでは週グリッドとモバイル一覧からカレンダーやタスク管理へ誤認する余地があり、pause/finish後の履歴は現行公開面にないため画像でも主張していない。

## 再現手順

素材取得から最終画像まで次で再現できる。開発サーバー、認証bypass、Playwright Chromium、ImageMagickが必要であり、captureは実バックエンド計測ではない。

```sh
PATH="$HOME/.bun/bin:$PATH" bun docs/design/ph-launch-2026-12/src/capture-tastile-materials.mjs
docs/design/ph-launch-2026-12/src/prepare-materials.sh
PATH="$HOME/.bun/bin:$PATH" bun docs/design/ph-launch-2026-12/src/render-ph-launch-images.mjs
```

編集可能な制作ソースは `src/`、素材切り出しは `materials/`、最終画像は `final/` にある。
