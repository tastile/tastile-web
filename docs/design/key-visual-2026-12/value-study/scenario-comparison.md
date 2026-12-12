# 合成生活ケース比較 — 手動 / 既存有料製品 / Tastile

この文書は、#327 の価値検証を視覚制作へつなぐための正本である。実在顧客や実測データは使わず、公開説明に使える合成ケースを使う。製品能力を「契約・実装済み」「一次資料で確認できる競合能力」「未検証の価値仮説」「実装gap」に分ける。

## 合成ケース

対象は、勤務時間が固定されながら、資格レポート・語学学習・銀行用事を並行して持つ生活者である。人物属性は仮説を主張するためのものではない。複数の生活要求が同じ週に競合する状況を作るための合成条件である。

- レポート: 残り120分。木曜19:00–20:30に90分、金曜19:00–19:30に30分を置く予定。金曜23:59まで。
- 語学学習: 火曜・木曜の通勤朝に30分。継続したい。
- 銀行用事: 45分。土曜12:00まで。
- 固定条件: 平日勤務09:00–17:00、睡眠23:30–07:00は保護する。
- 実行: 木曜のレポートは19:12に開始、19:35–19:45に中断、20:32に終了。実働は23+47=70分。
- ずれ: 木曜に予定していた90分のうち20分が残る。金曜のレポートは30分から50分へ増える。睡眠を削って木曜へ延長する選択はしない。
- 例外: 銀行用事は土曜12:00までの容量に収まらない。システムが隠さず、人間が延期・短縮・置換を判断する。

数値は合成fixtureであり、実測の削減効果ではない。

## 現在の手動管理 / 無料手段

| 観点 | 必要な入力 | 継続的な操作・判断 | 例外への対応 | 得られる結果 |
| --- | --- | --- | --- | --- |
| 初期計画 | 予定名、日時、所要時間、繰り返し、通知をカレンダーやタスクアプリへ入れる | 期限と優先度は本人が頭で持ち、空き時間へ手で置く | 最初から容量が足りない場合は本人が気づく必要がある | 静かな週には十分に機能する |
| 木曜の遅れ・中断 | 開始・中断・再開・終了をメモするか、記録を諦める | 予定ブロックを実績へ合わせて伸ばすか、予定のまま残すかを選ぶ | 実績を残すほど予定と記録が二重になり、残さなければ次の計算根拠が消える | 予定表が「当初の希望」か「事実」か分からなくなりやすい |
| 金曜への影響 | 残り20分を本人が計算する | 金曜19:00–19:30を19:00–19:50へ伸ばすか、別枠を探す | 金曜も押した場合は同じ判断を繰り返す | 崩れるたびに夜の修復作業が発生する |
| 銀行用事 | 45分と期限を入れる | 土曜午前の空き、通勤・睡眠・他の予定との兼ね合いを見る | 収まらない場合、どれを削るかを本人が全件から探す | 判断自体は残るが、問題の発見まで人間に残る |

無料手段でも、固定枠・繰り返し・予備枠・作業メモを運用すれば近いことはできる。したがって、Tastileの価値を「予定を置ける」「実績を残せる」とだけ説明してはいけない。

## 既存有料製品との一次資料比較

| 製品 | 一次資料で確認できる能力 | このケースで強い点 | Tastile側の差別化に使えないこと |
| --- | --- | --- | --- |
| Motion | Completed Timeを自動追記し、残り時間を調整できる。auto-schedulingはdeadline / priority / dependency / time windowから配置し、会議や競合で自動再配置する | 遅れ・残り時間・優先度変更を扱う土台がある。work/team向けの訴求が強い | 「実績を記録する」「残りを再配置する」「締切超過を警告する」をTastile固有と呼ぶこと |
| SkedPal | Time Maps、recurring routines / habits、missed/unscheduled sessions、Status Trackerがある。Status Trackerでは interruption を記録し、残りの日を自動調整し、Continueで元作業へ戻れる | 今回の中断ケースに最も近い。むしろTastileが説明すべき差が残っているかを厳しく検証する必要がある | interruption対応、自動再配置、繰り返し、時間帯指定を独自性とみなすこと |
| Sunsama | planned time / actual time / timerを持ち、timeboxingのauto-scheduling / auto-reschedulingがある。競合や早期終了でworking sessionを動かす | 日次の現実的な計画と実績記録が強い。人間がreview/approveする ritual を明示している | 実績記録や早期終了時の再配置だけで優位と言うこと |
| Structured / Tiimo | visual timeline、focus timer、未完了の見直しや再配置に近い機能がある | 今日何をするかを見やすくし、現在行動へ集中させる | 美しい予定表・focus timer・現在タスク表示を差別化とすること |

参照した主な一次資料:

- Motion: [AI Task Manager](https://www.usemotion.com/features/ai-task-manager), [Enhanced Time Tracking](https://www.usemotion.com/blog/introducing-enhanced-time-tracking-in-motion), [Auto-Scheduling](https://www.usemotion.com/help/time-management/auto-scheduling/reference-auto-scheduling/how-auto-scheduling-works-behind-the-scenes)
- SkedPal: [Time Maps](https://docs.skedpal.com/time-maps/introduction-to-time-maps), [Planning Routines and Habits](https://docs.skedpal.com/planning/planning-routines-and-habits), [Flow and Flexibility](https://docs.skedpal.com/status-tracker/workflows/flow-and-flexibility)
- Sunsama: [Daily Planning](https://www.sunsama.com/features/daily-planning), [Planned and Actual Times](https://help.sunsama.com/docs/usage-guides/tasks/planned-and-actual-times/), [Auto-scheduling and Rescheduling](https://help.sunsama.com/docs/usage-guides/timeboxing/timeboxing-auto-scheduling/)
- Structured: https://structured.app/
- Tiimo: https://www.tiimoapp.com/product/focus

## Tastileで扱う場合の価値仮説

Tastileの公開説明で検証すべきなのは、単なる自動再配置ではない。生活ルール・期限・容量・実行実績を別々の事実として保持し、未来の有効な時間構造だけを調整する点にある。

| 観点 | 利用者が一度入れるもの | 実行中に必要なもの | Tastileが返すもの | 人間に残るもの |
| --- | --- | --- | --- | --- |
| 生活ルール | レポートの総量・期限・分割条件、通勤朝の学習、銀行用事の期限、勤務・睡眠の保護 | 新しい要求や条件が変わったときだけ更新する | 条件に合う未来の配置候補 | ルール自体の意味と優先度 |
| 実行 | なし | start / pause / resume / finish、必要なら実績修正 | 予定と実績を分けた事実、残り需要 | 実行するかどうか |
| 木曜のずれ | なし | 中断と再開を記録する | 木曜70分の事実、金曜へ増える20分、睡眠保護との整合 | 20分をどこへ入れるかではなく、結果を受け入れるか |
| 銀行用事 | 45分・期限 | なし | 土曜正午までに収まらない理由 | 延期・短縮・別枠化の判断 |

この仮説が成立すれば、利用者の役割は「毎晩、予定表を修復する人」から「収まらない判断だけを決める人」へ変わる。これが今回採用する導入理由である。

> **予定を直す夜を、なくす。**
> 実行の事実は残し、未来の配置だけを整える。

ただし、一次資料比較の時点では、Motion / SkedPal / Sunsamaも中断・実績・自動再配置の一部を公開している。したがって、この訴求だけで既存製品に対する優位や支払意思が証明されたとは言えない。Tastile側が強く検証すべきなのは、条件つきの生活ルール、複数日またぐ残需要、人間へ返す容量判断を一つの実行統制として継続できるかである。

## 実装・契約・未検証の境界

公開説明で使えるのは次の範囲までである。

- v1契約には execution lifecycle、Placement、reflow、DemandDriven / Flow / nesting の概念がある。
- Web公開docsでは synthetic fixture として同種の生活シナリオを説明している。
- 現行のUI・API・solverがこのケースを端から端まで実用品質で処理した実測はない。
- 操作回数、修復時間、自動化率、支払意思、ROIは未検証である。

製品gap:

- core#598: QS実測に基づくスケジューリング品質の根本改善が未完了。
- core#606: QS-04で早期終了後の容量未解放と、超過時の後続予定への追従不足が観測されている。
- core#597追補: QS-05の翌日持ち越しは、残需要のidentity・duration・実績を照合した検証が未達。
- core#597追補: QS-06では独立したdue概念と期限×priorityの決定規則が未確定。
- core#607: QS-08のnested Frame / Transform / label駆動Sourceに能力不足が報告されている。

表現gap:

- 「中断を記録する」「残りを組み直す」だけでは、SkedPal / Motion / Sunsamaの公開能力と埋もれる。
- 現在の候補画像だけでは、木曜の中断から金曜の枠が出るまでに本人が何回操作したか、金曜も押した場合に何が起きるかは読み取れない。
- 支払意思を確認するには、同一ケースをTastile・SkedPal・利用者の現行手段で再現し、入力・確認・修正を含む操作数と結果を比べる必要がある。

## 結論

C案の価値訴求は、人間レビューへ進める仮説としては成立する。一方で、有料競合との一次資料比較により、「中断対応と自動再配置」だけでは支払理由に足りないことが確認された。公開claimは現時点で次に留める。

1. これはTastileの目標とする execution-control の価値仮説である。
2. 現行製品の実測済み効果ではない。
3. 実装gapはcore#598/#606/#607およびQS-05/06の未達として追跡されている。
4. 表現としては、条件つきの生活ルールと容量判断を、単発タスクの移動ではなく複数日の生活変化として見せる必要がある。
