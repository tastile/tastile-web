# Specification-fit review — 原文記録

レビュー条件: cold review後の修正版を見て、開示された制作契約との適合性を評価する。以下は independent visual reviewer から返された批評本文の記録である。体裁は見出しレベルのみ調整し、評価文は改変していない。

## 総評

> 修正後の5枚をブラウザの縮小表示と実寸表示で確認し、今回は開示された制作契約との適合性を評価しました。結論として、**4枚は公開候補として採用できますが、`concept-overview.png` に公開前修正が残るため、セット全体では条件付き採用**です。
>
> **判定: 修正して採用 / ほぼ公開可能**
>
> - 公開候補として現状採用できるもの:
>   - `declaration-generation.png`
>   - `resolution-placement.png`
>   - `execution-adjustment.png`
>   - `backend-structure.png`
> - 現物のままでは公開を止めるべきもの:
>   - `concept-overview.png`
>
> 制作契約との適合性は高いです。UI capture や架空アプリ画面は使われておらず、Core model、時間構造、実行事実、backend責務、unplaced reason、verified evidence が分かれています。必須テーマ5件もすべて揃っています。
>
> ただし、concept図は必須テーマの中心なので、そこに残っている視覚矛盾はセット全体の公開ブロッカーです。

## `concept-overview.png`

> 概ね解消されています。
>
> - `protected` / `placement` / `language 30` の重なりは解消。
> - `available window` の `19-22` が読める。
> - `resolve placements` は白字になり、低コントラストは解消。
> - feedback loop の破線と説明文の接触は解消。
> - protected / available window / generated placement / explicit unplaced の legend が追加された。
>
> **公開ブロッカーが2件残っています。**
>
> 1. **SATカード下部で文字が衝突している**
>
>    赤い `45 required / 30 available` と、右側の黒い補足文が重なっています。縮小表示でも確認でき、実寸ではより明確です。不可配置の理由を示す最重要部分なので、ここが潰れているのは致命的です。
>
> 2. **色の意味が legend / reading rule と一致していない**
>
>    legendでは橙色が `generated placement` です。しかし `language 30` は青色です。青色は legend にありません。
>
>    さらに下部の reading rule には `color means information type` とあります。`language 30` も生成された placement なら橙色であるべきです。別の情報種別なら、青色の意味を legend に追加する必要があります。現状は OR-Tools 的な「色・時間尺度・区間長で具体解を読む」原則に対して、色規則が一貫していません。
>
> - frontend画面紹介ではない: 適合
> - conceptを説明している: 適合
> - 仕様例であることが明示されている: 適合
> - 空白の意味を説明している: 適合
> - カレンダーを主役にしない: **境界線**
>
> 週次カレンダー風のDayカードが視覚中心です。ただし、screen mockup ではなく semantic view と明示され、色も時間構造の種別を示すため、完全な違反ではありません。それでも初見ではカレンダーアプリに近く見えます。
>
> **修正して採用。現物は不採用。** SATの文字衝突と色規則の矛盾を直せば、セットの中心図として採用できます。

## `declaration-generation.png`

> 解消されています。
>
> - 下部が `INDEPENDENT VERIFIED EXAMPLE` と明記された。
> - `not the recurring example above` と明示された。
> - 上部の recurring specification example と、下部の T06 explicit window verification が混ざらなくなった。
> - `generation.kind` / window / UTC時刻の差は、別例であることが分かれば矛盾ではなくなった。
>
> **Inngest的な composable primitive 分解に最もよく適合しています。**
>
> - generation / window / duration / split policy / horizon / priority が分解されている。
> - それらが `SourceTile` に入力される。
> - `declare → materialize → place` の処理段階がある。
> - occurrence instance と concrete placement が区別されている。
> - UI画面ではなく、Coreモデルの説明になっている。
> - 仕様例と検証済み入出力が分かれている。
>
> 大きな矛盾はありません。
>
> 軽い改善余地として、placementの右に続く緑の区間が何かは一見では分かりにくいです。window残りまたは配置可能範囲なら、`window remaining` / `placement may exist here` のような短いラベルや bracket があるとより明確です。ただし公開を止めるほどではありません。
>
> **採用**

## `resolution-placement.png`

> 解消されています。
>
> - `layer / rank / key merge` は白字になり読める。
> - `conflicting_source_tile_id: null` の意味が caption で説明された。
> - 容量算術、output shape、numeric reason registry の対応が明確。
>
> **Timefold的な「制約・解・解けない理由・正直な失敗」に最もよく適合しています。**
>
> - fixed commitment と candidate window という制約がある。
> - `180 - 150 = 30` の具体解がある。
> - `45 required` が入らない理由がある。
> - occurrenceを silent drop しないことが明確。
> - `INSUFFICIENT_CAPACITY` などの失敗語彙がある。
> - resolution pipeline がある。
> - 時間軸、区間長、算術が一致している。
>
> 数値・時間・因果の矛盾は見つかりませんでした。
>
> 残るのは公開資料としての小さな読みやすさの問題です。
>
> - `v1-07`、`AT-151/152` は内部識別子に見える。
> - `AT-151/152 expose this...` は根拠の存在を示しますが、図だけでは参照先へ辿れない。
>
> ただし、制作契約はCore/backend能力と実入出力への根拠を求めているため、内部 evidence reference 自体は妥当です。周囲の公開文書からリンクできれば十分です。
>
> **採用**。5枚の中で最も完成度が高いです。

## `execution-adjustment.png`

> 解消されています。
>
> - `20 carried + 90 original = 110 future → 60 + 50` が明記された。
> - Friday の空の facts 行が `no execution yet` になった。
> - `finish state=2` だけでなく `finish (normal)` になった。
> - 実行事実・計画・未来配置・自動化境界の関係が追いやすくなった。
>
> **Temporal的な現象・イベント・処理境界の分離と、Timefold的な変更応答に適合しています。**
>
> - plan と facts が混ざっていない。
> - pause / resume / finish が event として分かれている。
> - realityを上書きせず、futureだけを再構成する思想が分かる。
> - systemが行う再評価と、userが行う defer / shorten / replace の境界が正直。
> - verified lifecycle evidence が specification example と分かれている。
>
> 大きな矛盾はありません。
>
> `state=2` / `finish_kind=0` は依然として内部符号ですが、`finish (normal)` が併記されたため理解はできます。公開図としては、周辺文書で numeric lifecycle vocabulary を説明するか、括弧内の normal表記を主表示にするとより親切です。
>
> **採用**

## `backend-structure.png`

> 概ね解消されています。
>
> - command envelope が `same command path` でAPI経路へ関連付けられた。
> - clients / api / domain / storage / worker の責務境界は明確。
> - read projection と canonical rows が分かれている。
> - worker crate と outbox / due work が非同期境界として見える。
>
> **Temporal的な処理境界の説明として適合しています。**
>
> - clientsは宣言とreadを行う。
> - APIは transport / validation / scope に限定される。
> - domain crate が resolutionとfact derivationを所有する。
> - PostgreSQLがcanonical factsを持つ。
> - workerがbounded asynchronous passesを持つ。
> - private operationsを見せない範囲も明示されている。
> - UI capabilityを能力上限にしていない。
>
> 公開を止める問題ではありませんが、2点の改善余地があります。
>
> 1. `same command path` の矢印は、command envelope自体がAPIへ何かを送るように見えます。envelopeはactorではなくschemaなので、方向矢印ではなく点線のassociationのほうが正確です。
> 2. workerの処理結果がどうdomain/storageへ戻るかは明示されていません。`flow_pass` などのpassは見えますが、非同期処理が canonical facts を更新する帰路は図だけでは弱いです。
>
> `prompts / notifications` の矢印先も、APIなのかdomainなのか少し曖昧です。
>
> **採用**。公開資料として使えます。上記は精度改善であり、公開ブロッカーではありません。

## 参照原理との対応

> - **Inngest的 primitive分解**: `declaration-generation` で十分に実現。
> - **OR-Tools的な色・時間尺度・区間長による具体解**: `resolution-placement` と `execution-adjustment` で実現。`concept-overview` は色規則の矛盾を修正する必要あり。
> - **Temporal的な現象・イベント・処理境界の分離**: `execution-adjustment` と `backend-structure` で実現。
> - **Timefold的な制約・解・解けない理由・変更応答**: `resolution-placement` と `execution-adjustment` で強く実現。
> - **UI capture / 架空アプリ画面を主役にしない**: 概ね適合。`concept-overview` の週次タイムラインだけ、カレンダー的に見える余地が残る。
> - **仕様例と検証済み出力を区別**: `declaration-generation` で明確に改善。他図でも specification-shaped / verified evidence の区別がある。
> - **UI露出を能力上限にしない**: 適合。backend能力がUI captureより上位のモデルとして説明されている。

## 公開候補として最低限残る修正

> 公開前に必須なのは2件です。
>
> 1. **`concept-overview` のSATカード下部の文字衝突を解消する**
>    - `45 required / 30 available` と黒い補足文を重ねない。
>    - 赤い注記をカード外に出すか、2行化するか、黒い注記を別位置へ移す。
>
> 2. **`concept-overview` の色規則を一致させる**
>    - `language 30` を generated placement と同じ橙色にする、または
>    - 青色の情報種別を legend に追加する、または
>    - `color means information type` の説明を実際の色規則に合わせて修正する。
>
> 必須ではないが推奨する修正は3件です。
>
> 3. `declaration-generation` の緑の trailing interval に、window残りなのか配置可能範囲なのかを示す短いラベルを付ける。
> 4. `state=2`、`finish_kind=0`、`AT-151/152`、`v1-07` などの内部符号を周辺文書で説明するか、公開図では人間可読な語を主表示にする。
> 5. `backend-structure` で workerの結果がdomain/storageへ戻る経路を追加し、command envelopeは方向矢印ではなくassociation線にする。
