# Cold review — 原文記録

レビュー条件: 5枚のPNGだけを見る。リポジトリ、製品仕様、外部情報は参照しない。以下は independent visual reviewer から返された批評本文の記録である。体裁は見出しレベルのみ調整し、評価文は改変していない。

## 総評

> 指定された5枚のPNGだけを、ブラウザの縮小表示と100%実寸表示で確認しました。リポジトリ・製品仕様・外部情報は参照していません。総評としては、**セットとしては修正して採用できますが、このまま公開するのは避けるべき**です。
>
> **判定: 修正して採用**
>
> - 最も強い図: `resolution-placement.png`
> - 最も弱い図: `concept-overview.png`
> - 次に弱い図: `execution-adjustment.png`
>
> `concept-overview` は製品 conceptual model を伝える中心図ですが、文字の欠け・重なり・低コントラストが重なっており、公開図版としては最も未熟に見えます。`execution-adjustment` は見た目は整っていますが、残り20分が翌日の110分へ繋がる説明が欠けており、因果理解を妨げます。

## `concept-overview.png`

> 宣言した作業を、発生インスタンス・時間配置・実行記録・未来の再評価へ変換する、スケジューリング/実行制御システムの説明に見えます。単なるカレンダーではなく、feedback loop を持つ backend/product concept だと分かります。
>
> 概ね読めます。
>
> - 入力: 左の declared input
> - 処理: `resolve`
> - 出力: 曜日ごとの placement / protected time / unplaced
> - 調整: 下部の feedback loop
>
> ただし、土曜日の `unplaced` がどのようにユーザー判断または再評価へ繋がるかは、構造としては示されていません。feedback loop の存在は分かりますが、失敗からループへの因果はやや抽象です。
>
> **カレンダーアプリまたはタスク管理アプリと誤認する余地は高い**です。曜日・時間軸・作業バーが画面中央を占めるためです。下部に「screen mockup ではない」と明記されていますが、注記が小さく、初見の印象を覆すほど強くはありません。
>
> `Wed 60 + Thu 90 + Fri 90 = 240` は正しく読めます。各曜日の時間スケールは視覚的には概ね一致しています。空白を「睡眠・休息・未使用容量」として埋めない説明は良いです。
>
> 一方で、客観的な表示問題が複数あります。
>
> - `protected` がバーに隠れて `protect` に見える。
> - `available ...` のラベルがカード境界で欠ける。
> - Thursday の `placement` と `language 30` が重なる。
> - 下部ループの `resolve placements` は青地に青系文字で非常に読みにくい。色情報から概算するとコントラストは約1.6:1です。
> - dashed feedback line が説明文に重なり、文字を横切っている。
>
> **修正して採用**。中心的な図として価値がありますが、現状のラベル欠けと低コントラストは公開品質ではありません。

## `declaration-generation.png`

> 1つの source declaration から、繰り返し occurrence と具体 placement を生成する scheduling backend の説明に見えます。カレンダーUIそのものよりも、宣言コンパイラまたは生成ルールの説明に近いです。
>
> - 入力: generation / window / duration / split policy / horizon / priority
> - 処理: `declare → materialize → place`
> - 出力: Tue/Thu の occurrence と placement
>
> この三段構成は分かりやすいです。ただし、失敗・競合・調整はほぼ示されていません。`horizon + priority` が contention に触れていますが、競合時に何が起きるかは読めません。
>
> 一般的な workflow 図やルールエンジン図と誤認する余地は中程度あります。右側の時間軸があるためカレンダーアプリにも見えますが、`SourceTile` や `materialize` があるおかげで backend concept だとは推測できます。
>
> 主図では、30分 placement の長さと時間軸の関係は概ね正しく見えます。
>
> 一方、下部の verified API excerpt は主例との対応が弱いです。
>
> - 主例: `generation kind: 1`, Tue/Thu
> - 下部: `generation.kind: 0`
> - 主例の window: `+10 .. +70 min`
> - 下部: `window: 0..1800000 ms` つまり30分
> - 主図は朝の時刻、下部は `12:15:00Z`
>
> 別の検証例なのか、同一例の一部なのかが初見では分かりません。仕様上は正しいとしても、図版だけを見ると数値が矛盾しているように見えます。
>
> **修正して採用**。主図は良いですが、下部 evidence strip を「独立した検証例」と明確に分けるか、主例と値を一致させる必要があります。

## `resolution-placement.png`

> 固定予定と要求時間から容量を計算し、置けない場合に明示的な unplaced 結果を返す、 scheduling backend の resolver/placement engine の説明に見えます。
>
> 5枚の中で最も明確です。
>
> - 入力: fixed commitment、candidate window、required duration
> - 処理: capacity arithmetic、invariant validation
> - 出力: EffectivePlacement または unplaced output
> - 失敗: `INSUFFICIENT_CAPACITY` が明示されている
>
> 調整後の選択肢までは示されていませんが、この図の主題が「silent omission しない失敗」なら、不足ではありません。
>
> 時間帯の図なのでカレンダーアプリに見える余地はあります。ただし、容量計算・blocked output・reason registry があるため、単なるカレンダーUIより backend の説明だと理解しやすいです。infrastructure 図との誤認は少ないです。
>
> - `180 window - 150 fixed = 30 available` は正しい。
> - `45 min required` が入らない因果が明確。
> - `2700000 ms = 45 min`、`1800000 ms = 30 min` も一致。
> - 09:00–11:30、09:00–12:00、11:30–12:00 の長さは視覚的に妥当。
> - 空白ではなく残容量を斜線で示している点も良いです。
>
> 弱点は2点です。
>
> - 下部 pipeline の `layer / rank / key merge` が青地に青系文字で読みにくい。
> - `conflicting_source_tile_id: null` は、fixed commitment がある場面なのになぜ null なのか、初見では疑問に見える可能性があります。
>
> **修正して採用**。ほぼ採用できます。青色工程ラベルのコントラストだけは公開前に直すべきです。

## `execution-adjustment.png`

> 計画と実績を別々に記録し、実行のずれを根拠に未来の movable work を再構成するシステムの説明に見えます。単なる記録アプリではなく、自動調整の境界を説明する図です。
>
> - 入力: Thursday の plan と実行 facts
> - 処理: active time の集計、future placement の再評価
> - 出力: Friday の 60分 + 50分
> - 調整境界: system が re-evaluate し、user が defer / shorten / replace を選ぶ
>
> 構図は良いです。ただし、capacity 不足時の具体的な失敗分岐はなく、失敗処理は文章でのみ示されています。
>
> **カレンダーアプリやタスク管理アプリと誤認する余地は高い**です。2日分の時間軸が主 visual だからです。`system re-evaluates` と `user still chooses` の境界説明がなければ、普通の予定調整UIにも見えます。
>
> 時間バーの比例関係は概ね正しく見えます。
>
> - `23 + 47 = 70 active`
> - pause が10分
> - finish 20:32
> - Friday の `60 min + 10 min gap + 50 min`
>
> これらは視覚的に読めます。
>
> 最大の弱点は因果の橋渡しです。
>
> - 左: `90 planned - 70 active = 20 remaining`
> - 右: future は `60 + 50 = 110`
>
> 右側には `original 90` があるため、意図は `20 carried over + 90 original = 110` だと推測できます。しかし、その加算がどこにも書かれていません。初見では「残り20分なのに、なぜ未来が110分になるのか」が分かりません。
>
> また、
>
> - `finish state=2` は凡例がなく、実装者向けの符号に見える。
> - Friday の `facts` 行が空白だが、「まだ無い」のか「欠損」なのかが少し曖昧。
>
> **修正して採用**。図の方向性は強いですが、`20 + 90 = 110 → 60 + 50` の算段を明示しないと、数値の信頼性を損ないます。

## `backend-structure.png`

> clients / API / domain core / storage / worker の責務境界を示す backend architecture 図に見えます。製品機能そのものより、scheduling core の所有権とデータフローの説明です。
>
> 概ね読めます。
>
> - 入力: Web / Android / Desktop / CLI からの commands
> - 処理: API validation、domain crate の resolve / materialization / execution runtime
> - 出力: PostgreSQL の canonical facts、read models / sync
> - 調整: worker crate の bounded asynchronous passes、outbox / due work、prompts / notifications
>
> 失敗面は `errors carry numeric kind + violations[]` として書かれていますが、command envelope が図の主経路に接続されていません。そのため、失敗がどこで返るかは構造からはやや読みにくいです。
>
> これは意図的な infrastructure/backend 図なので、infrastructure 図に見えること自体は問題ではありません。ただし、**製品固有ではない一般的な backend 図に見える余地は高い**です。`source_schedule`、`placement`、`execution` などの語がなければ、任意の event-driven backend に見えます。
>
> カレンダーアプリやタスク管理UIと誤認する余地は低いです。
>
> 数値・時間の主張はほぼないため、比例表現の問題はありません。空白と配置は良好です。
>
> 矢印は概ね読めますが、以下は改善余地です。
>
> - command envelope が浮いており、どの command 経路の shape か視覚的に接続されていない。
> - `prompts / notifications` の矢印は実寸では読めるが、縮小表示では弱い。
> - worker の失敗・retry・停滞時の扱いは読めない。
>
> **採用**。責務境界図としては最も安定しています。公開用途によっては command envelope を経路へ接続するとより良いですが、不採用にするほどの問題はありません。

## 優先修正

> 1. `concept-overview` の曜日カードで、行ラベル・時間バー・注記が重ならないよう左側 gutter を広げる。
> 2. `available ...`、`protected`、`language 30` の欠け・遮蔽を解消する。
> 3. 青い pill 上の青系文字を白または十分な明暗差のある色へ変更する。`resolve placements`、`layer / rank / key merge` が対象。
> 4. feedback loop の破線と説明文を離す。
> 5. `execution-adjustment` に `20 carried + 90 original = 110 → 60 + 50` を明記する。
> 6. Friday の空の `facts` 行を `no execution yet` などと明示する。
> 7. `declaration-generation` の下部API例を独立検証例と明記するか、主例と generation kind / window / 時刻を一致させる。
> 8. `finish state=2` を公開図では具体的な状態名に置き換える。
> 9. `backend-structure` の command envelope を API command 経路へ線で接続する。
> 10. 色・斜線・点線の意味は、単独で使う各図にも最小限の凡例を付ける。
