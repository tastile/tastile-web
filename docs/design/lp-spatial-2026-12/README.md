# LP空間設計の実装証跡 — 2026-12

対象はHome (`/`) の空間構成である。review `6324458488` と #329 の「LP空間設計の実物確認・残件」に対し、成立済みの960px / 672px / 1280px / viewportの幅階層は保持し、独立した図の横並びだけを一つの連続した視覚体験へ作り替えた。幅の再設計やコンセプト研究には戻っていない。

## 採用した構成

capability journeyは6枚の独立カードではなく、公開用に合成した一つの語学レビューを追う幅3300pxの視覚空間である。火・木07:10・30分という一つの宣言が、発生、配置、実行の事実、未充足、未来配置の再評価、Coreへの入力とread modelの出力へ連続して姿を変える。同一の緑の時間対象を各段階で保持し、固定時間はhatch、判断が残る領域は赤、未来の変更だけをamberで示す。scroll-jackingはなく、vertical scrollは奪わない。

全6能力を同じ粒度で説明する必要はないため、図の主体は宣言からCoreまでの意味の連鎖とし、各能力の詳細は従来どおりDocsへリンクする。rail前方にあった最初の2能力の重複表示は削除した。

## 幅階層の保持

基準幅はLPローカルに分離し、共通のapp/docs `layout-shell` は変更していない。

| 用途 | desktop 1440での実測 | viewport比 | x |
| --- | ---: | ---: | ---: |
| Hero / 通常コンテンツ軸 | 960px | 0.667 | 240 |
| 読み物軸 | 672px | 0.467 | 384 |
| Hero visual / wide axis | 1280px | 0.889 | 80 |
| capability journey container | 1440px | 1.000 | 0 |

## 実描画

| Home desktop | Home mobile |
| --- | --- |
| ![Home desktop](home-desktop-en-final.jpg) | ![Home mobile](home-mobile-ja-final.jpg) |

| Journey start | Journey middle | Journey end |
| --- | --- | --- |
| ![journey start](journey-desktop-start.jpg) | ![journey middle](journey-desktop-middle.jpg) | ![journey end](journey-desktop-end.jpg) |

mobile endpointの実描画:

![mobile journey end](journey-mobile-end.png)

## 全区間の到達証拠

`interaction-result.json` の実測値である。desktop viewportは1440×1000、mobile viewportは390×844。

| viewport | scrollWidth | clientWidth | max scrollLeft | start | middle | end |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| desktop | 3300 | 1440 | 1860 | 0 | 1180 | 1860 |
| mobile | 3300 | 390 | 2910 | 0 | 1107 | 2910 |

semantic stopはdesktopで `240 / 710 / 1180 / 1650 / 2120 / 2590`、mobileで `20 / 563 / 1107 / 1650 / 2193 / 2737` である。end画像はscrollLeftが最大値へ到達した状態で、Core / clients / read model / commandの最終対象が同一viewport内に見える。前後buttonは固定割合の`scrollBy`ではなく、これらのstop位置へ移動する。先頭ではprev、終端ではnextが無効化される。mobileでもnextは最終stopでクランプせず、rail最大値2910まで進むことを確認した。

`input-proof.json` の実測では、keyboard ArrowRightで `0 → 37`、reduced motion環境でのnext操作でsemantic target `710` へ到達し、mobile touch swipeで `0 → 872` へ移動した。`prefers-reduced-motion`ではrailの`scroll-behavior`を`auto`へ切り替える。

## 独立した実描画確認

初回のscoped reviewではmobile 390pxでnextが`2737`に止まり、最大`2910`へ届かないImportantが見つかった。最終stopではcaption位置ではなくrail最大値へ移動するよう修正し、再確認ではnextが`0 → 563 → 1107 → 1650 → 2193 → 2910`へ進み、末端でdisabledになることが確認された。最終判定はCritical / ImportantなしのAcceptである。独立レビューは欠陥発見の証拠であり、最終承認の代替ではない。

## JavaScriptなしの境界

no-JSではbuttonを表示しない。server-rendered railは残り、`tabIndex=0`のfocusableな水平scroll領域として閲覧できる。`nojs-home.jpg`はrail直上の実描画で、`interaction-result.json`ではcontrols hidden / rail exists / focusable / text visibleを確認している。

root `loading.tsx`を削除した影響を公開LP以外へ広げないため、認証後app、dashboard、cli、auth配下には共有の`LoadingFallback`を使うroute-local loadingを戻した。公開marketing/docsはspinnerだけのfallbackを持たず、app側の遷移表示は除去しない。

## 後半の収束

Manifestoで示す実行逸脱、capability journeyで示す能力連鎖、後半で示す利用条件の役割を分けた。Availability / FAQ / CTAはdisplay headingの反復を避け、読み物幅の短い確認導線へ縮めた。提供条件、無認証Docs、正確性の注意、最終CTAは削除せず、Home後半では繰り返し説明しない。

## 参照と公開境界

参照は構成原理の確認に限定し、コピーやUIを移植していない。第三者の画面写真は再配布権限を確認できないため、公開Git treeから`reference-linear.jpg`、`reference-stripe.jpg`、`reference-inngest.jpg`を削除し、原参照リンクと観察記録へ置き換えた。履歴rewriteはしていない。

| Reference | 観察した構造 | Tastileへの翻訳 |
| --- | --- | --- |
| [Linear](https://linear.app/) | 狭いreading axisから製品visualの大きな面へ移し、後半で機能集合へ収束する | Heroの狭い軸からwide visual、full-width journeyへ段階を設けた |
| [Stripe](https://stripe.com/) | viewport端まで使うvisual面と、小さな本文幅の落差で製品の規模感を作る | 背景ではなく時間構造そのものをviewport幅へ出した |
| [Inngest](https://www.inngest.com/) | 機構を断面図と工程の連続として説明し、装飾カードの一覧にしない | 宣言からCore/clientまでを一つの探索空間として扱った |

## 保持したものと限界

保持したものは6能力のDocs導線、公開fixtureと仕様例の区別、90+15 fragmentation semantics、command client→Core / read・sync Core→client、静的配信、認証/登録制限/法務/API/課金の導線、`#173` freezeとrelease→main明示承認境界である。

限界は、合成ケースが語学レビューに絞られるためreportの240分例を同じ図では展開していないこと、railの3300px全体を一度に俯瞰できないこと、mobileでは図の細部を読むために水平探索が必要なことである。全能力の詳細粒度はDocs詳細ページが担う。
