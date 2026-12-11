# Value-first key visual research — 2026-12

このディレクトリは、PR #331 review `6298737457` と全面改訂済み #327/#328/#329 に基づく作り直しである。過去の3系統スタディは研究資料として保持するが、現FCP系をHero採用せず、微修正を反復せず、#329へ展開しない。

目的は、**お金を払ってでも導入する理由になりうる一つの生活上的変化**を選び、その変化を機能機構の説明より先に視覚作品として検討することである。AIレビューは購買意欲や市場需要の実証ではない。未検証の製品能力・ROI・削減時間は主張しない。

## 競合有料製品の一次資料比較

| 製品 | 支払対象となる約束 | 裏付けとして見せるもの | 価格・条件 | Tastileが使えない訴求 |
| --- | --- | --- | --- | --- |
| Motion | 「計画に時間を使わず実行する」。AIがdeadline / priority / dependency / time windowからworkdayを組み、中断時に即座にreshuffleする | Heroは左に大きな約束、右にタスク優先度・AI chat・通知の実UI collage。下部に1 million usersと企業ロゴ | Pro AI $19/seat/mo（annual）。Business AI $29/seat/mo（annual、公式pricingの表示） | 「自動で予定を組む」「中断で再配置する」だけでは差別化できない。Motionはその約束をwork/team領域で強く占有している |
| SkedPal | To-doを個人化されたtime-blocked scheduleへ変える。Time Mapのgreen/yellow/red preference、21/60日scheduling window、recurring routines / habits、missed/unscheduled session handling、Proのinstant update / Status Tracker / integrated time tracking | Heroは中央の一文とCTA。docsはTime Mapとrecurring habitの具体的な設定手順を示す | Core $9.95/mo、Pro $14.95/mo（いずれもannual billing表示） | time window、繰り返し、優先度、missed session対応をTastile固有として主張できない。最も近い競合であり、機能名の一致だけでは勝てない |
| Sunsama | 「その日を計画する時間ではなく、大事なことに使う」。実際のtask/calendar/email/Slackから realistic な一日を人間がreview/approveする | 大きな outcome copy、 integrations、daily planning ritual、ユーザーの継続利用証言。価格方針では毎日使う価値・持続可能な品質を説明する | $22/user/month monthly、$204/user/year annual | Sunsamaは意図的に人間のdaily planning ritualを残している。Tastileは「儀式としての日次計画」を美しくする方向では勝てない |
| Structured | 予定とtaskを一つの美しいvisual timelineで把握し、overwhelmを減らす | 最初の画面は製品UIではなく生活空間の写真。以降は具体的な一日タイムラインと大きな利用者数・reviewを見せる | free + Pro。価格詳細は今回の比較対象外 | 美しい予定表、focus timer、視覚的な一日の見通しはTastile固有ではない |
| Tiimo | neurodivergentな利用者が時間を視覚的に把握し、focus timerで今の行動へ集中する | 複数端末、具体的な現在タスク、Live Activity / widget / Dynamic Island | free + Pro。価格は地域・checkout依存と明記 | focus timerや現在タスクの大きな表示だけでは差別化できない |

一次資料URL:

- Motion: https://www.usemotion.com/features/ai-task-manager / https://www.usemotion.com/pricing
- SkedPal: https://www.skedpal.com/pricing / https://docs.skedpal.com/time-maps/introduction-to-time-maps / https://docs.skedpal.com/planning/planning-routines-and-habits
- Sunsama: https://www.sunsama.com/features/daily-planning / https://help.sunsama.com/docs/billing/pricing-manifesto/
- Structured: https://structured.app/
- Tiimo: https://www.tiimoapp.com/ / https://www.tiimoapp.com/product/focus

実際に取得した同サイズ参照画像は [`references/`](references/) に置く。第三者画像は研究用であり、公開資産へ流用しない。

## 比較から見えた隙間

MotionとSkedPalは、自動配置・優先度・変更時の再調整をすでに強く訴求している。Sunsamaは、人間が毎日の計画をreview/approveする ritual を製品価値として保持している。StructuredとTiimoは、見通しと現在の行動を美しく示す。

したがってTastileが「自動time-blocking」「予定の自動再配置」「今のタスクが見える」ことを売りにしても、支払理由は弱い。一方で、Core正本が中心に置くのは、**実行の事実を計画へ上書きせず、現実とずれた後も有効な時間構造を保ち、必要な判断だけを人へ返す**ことである。この違いが響くのは、これまで予定表が現実に負けて信頼を失っていた人である。

## 採用する一つの導入理由

> **予定を直す夜を、なくす。**
> 実行の事実は残し、未来の配置だけを整える。

英語の短い表現候補:

> **When the day slips, the plan stays honest.**

この価値提案は「15分を翌日へ移す機構」ではない。中断・遅れ・早期終了・未完了が起きても、過去を書き換えず、次に何をすればよいかが信頼できる状態を保つ、という生活上の変化である。支払意思の実証にはまだ使えず、検証対象の価値仮説として扱う。

## 製品gapと表現gapの分離

### 表現gap

- 過去のFCP系画像は、単発レポートの15分 overflow と独立した土曜判断を並べた機構説明であり、なぜ日常に導入するかが見えなかった。
- 現在行動カードや接続線はTastileの内部機構を表せても、「予定を直す夜」という負担の消失は伝えていなかった。
- 美しい予定表・focus timer・自動再配置の羅列は競合の訴求へ埋もれる。

### 製品gap

この価値仮説に必要な能力の一部は、現行Coreで未証明またはgapとして追跡されている。公開claimとして、利用可能で測定済みの能力のように扱ってはいけない。

- tastile-core#598: QS実測に基づくスケジューリング品質・形式モデル・実装の根本改善を追跡中。
- tastile-core#606: QS-04で観測された早期終了後の容量未解放と、超過時の後続予定への追従不足。
- tastile-core#597 追補: QS-05の翌日持ち越しは、残需要のidentity・duration・実績と翌日以降への再配置/未配置理由をまだ十分に検証していない。
- tastile-core#597 追補: QS-06では独立したdue概念と期限×priorityの決定規則が未確定。
- tastile-core#607: QS-08で報告されたnested Frame / Transform / label駆動Sourceの能力不足。

したがって、今回の視覚は **synthetic life fixture / target execution-control model** であり、現行製品の測定済み出力・一般提供済み能力・ROI証明ではない。公開採用する場合は、提供条件ページと機能図版でこの境界を分ける必要がある。

## 制作方針

- 主役は内部機構ではなく、利用者が感じる変化: 「予定表を直す作業」が消え、次の行動を信頼できること。
- 負の状態を長々と説明しない。一目で分かる対比または時間の連続性を使う。
- 全機能を一画面に入れない。sleep / work / recurrence / 期限 / human choiceのうち、価値の証明に必要なものだけを使う。
- MotionのUI collage、Sunsamaのoutcome copy、Structuredの生活感、Tiimoの現在行動の具体性を参照するが、画面や文言を流用しない。
- 自動再配置そのものではなく、**factとfutureが分かれていることによる信頼**を視覚の中心に置く。

## 制作物と参照比較

同じ閲覧条件で並べた比較画像は [`comparisons/`](comparisons/) にある。

![Paid products vs selected candidate](comparisons/comparison-paid-promises.png)

![Planner references vs candidates](comparisons/comparison-life-planners.png)

3候補は次の通りである。

| 候補 | 表現原理 | 判断 |
| --- | --- | --- |
| [A material ribbon](candidates/value-a-material-ribbon.png) | 過去を固い材質、未来を透過した可動材として分け、fact / future の違いを造形で示す | 棄却。帯の意味を読み解く必要があり、何の手間が減るかが初見で伝わらない |
| [B interrupted evening](candidates/value-b-interrupted-evening.png) | 遅れ・中断・実績・翌日調整を4コマの連続画像で示す | 主案としては棄却。中断の説明補助には使えるが、夜の修復負担の消失が弱い |
| [C repair night gone](candidates/value-c-repair-night-gone.png) | 夜中に予定を直している状態と、事実を残しつつ未来だけが調整される状態を左右対比で示す | 人間レビューへ進める主案として採用。支払意思の実証ではなく検証用の価値仮説 |

Cの最終画像:

![Selected value candidate](candidates/value-c-repair-night-gone.png)

Cでは、左側に22:47の手動修復、右側に木曜の実行事実、金曜へ増える残り50分、保護された睡眠、土曜正午へ収まらない銀行用事を置く。下部には、一度入力する生活要件と、実行中に必要な start / pause / resume / finish を示す。`was 30m` から `50m` への差は、当初の予定を消さずに、木曜の未達20分が未来へ反映されたことを示す合成fixtureである。

## 独立批評と採否

独立批評の原文は [`independent-review.md`](independent-review.md) に記録した。

要点だけを抜き出すと、初回cold reviewとmarket critiqueはともにCを主案とした。ただしmarket critiqueは、SkedPal / Motion / Sunsamaも interruption、実績記録、自動再配置の一部を公開しているため、「中断を記録する」「残りを組み直す」だけでは乗換理由にならないと指摘した。最終確認でもCは人間レビュー候補として採用されたが、入力・確認・修正を含む実操作がどれだけ減るかは未証明のままである。

したがって採用判断は次の通りである。

- **採用**: Cを、人間レビューへ進める一つの価値仮説の主案とする。
- **棄却**: Aを単独案として採用すること。Bを主案とすること。
- **保留**: Cが支払意思に足るかどうか。AIレビューと画像の好反応だけでは判断しない。
- **必要な次検証**: 同一ケースをTastile・SkedPal・利用者の現行手段で再現し、入力・確認・修正を含む操作数と結果を比較すること。ただしこれは製品gapの検証であり、この公開サイトticketのために機能追加しない。

## 公開claimの事実確認

公開説明で使ってよいのは次の形までである。

- 「Tastileが目指す execution-control の価値仮説」である。
- 画像は **synthetic life fixture / target execution-control model** であり、現行製品の実測出力ではない。
- 操作回数、修復時間、自動化率、ROI、支払意思は未検証である。
- Motion / SkedPal / Sunsamaが同種の一部能力を公開している以上、他社未対応とは言わない。
- 製品gapはcore#598/#606/#607およびQS-05/06の未達として明示する。

シナリオの入力・操作・例外・結果の詳細は [`scenario-comparison.md`](scenario-comparison.md) を正本とする。
