# LP空間設計の実装証跡 — 2026-12

対象: Home (`/`) の空間構成。`104c9fe0` のuniform shell / mosaic構成に対するreview `6318365898`を受け、6能力の意味とDocs導線を保持したままLPの幅階層と探索方法を作り直した。

## 採用した空間構造

基準幅はLPローカルに分離し、共通のapp/docs `layout-shell` は変更していない。

| 用途 | desktop 1440での実測 | viewport比 | x |
| --- | ---: | ---: | ---: |
| Hero / 通常コンテンツ軸 | 960px | 0.667 | 240 |
| 読み物軸 | 672px | 0.467 | 384 |
| Hero visual / wide axis | 1280px | 0.889 | 80 |
| capability journey container | 1440px | 1.000 | 0 |

実測は `.tmp/lp-spatial/after/home-desktop-en-metrics.json` に基づく。背景だけを広げた全幅ではなく、宣言・反復・配置・実行・再調整・Core/clientの図版そのものがviewport幅のhorizontal journeyとして展開する。

## スクロールによる意味の展開

capability journeyはvertical scrollを奪わない。`overflow-x`の局所的な横探索として実装し、宣言→反復生成→時間配置→実行評価→再調整→Core/clientの順に同じ製品意味をたどる。中央のtime placementだけを大きくし、前後の能力は小さめの断面として扱う。mobileでも同型6カードの縦積みではなく、同じ横探索へtouch swipeで入る。

操作は次の3系統を保持する。

- touch / trackpad / horizontal scroll
- rail focus後のkeyboard左右キー
- 先頭コントロールと各stageのnext button（inline scriptによるscroll。hydration待ちではない）

JavaScript無効時もserver-rendered content自体は表示される。root `loading.tsx`のstreaming fallbackを外し、no-JSで中央spinnerだけになる状態を解消した。no-JSではbuttonは動かないが、内容はDOM上に存在し、keyboard / pointing deviceの水平scrollで到達できる。

## Before / After

| Desktop | Mobile |
| --- | --- |
| ![Home desktop before/after](home-desktop-before-after.jpg) | ![Home mobile before/after](home-mobile-before-after.jpg) |

## Capability journeyの実描画

| Start | Middle | End |
| --- | --- | --- |
| ![journey start](journey-desktop-start.jpg) | ![journey middle](journey-desktop-middle.jpg) | ![journey end](journey-desktop-end.jpg) |

## 参照比較

参照は構成原理の確認に限定し、コピーやUIを移植していない。

| Reference | 観察した構造 | Tastileへの翻訳 |
| --- | --- | --- |
| ![Linear](reference-linear.jpg) | Linearは狭いreading axisから製品visualの大きな面へ移し、後半で機能集合へ収束する | TastileではHeroの狭い軸からwide visual、さらにfull-width journeyへ段階を設けた |
| ![Stripe](reference-stripe.jpg) | Stripeはviewport端まで使うvisual面と、小さな本文幅の落差で製品の規模感を作る | Tastileでは背景ではなく時間構造そのものをviewport幅へ出した |
| ![Inngest](reference-inngest.jpg) | Inngestは機構を断面図と工程の連続として説明し、装飾カードの一覧にしない | Tastileでは宣言からCore/clientまでを一つの探索列として扱った |

## 独立レビューと修正

初回の独立rendered reviewはCriticalなし・Important 2件でReviseだった。

1. desktopでhorizontal journeyの操作が発見・操作しにくい
2. JavaScript無効時に空白spinnerだけが表示される

修正結果:

- `scrollbar-color`を明示し、先頭コントロールと各stageのnext buttonを追加した
- inline scriptのclick controlは実ブラウザで `scrollLeft 0 → 1140` を確認した
- keyboard ArrowRightでもscrollが進むことを確認した
- root `loading.tsx`を削除し、JS無効でHero本文とHeaderが描画されることを確認した
- scoped re-checkはCritical / ImportantなしのAccept。独立レビューは欠陥発見の証拠であり、最終採用の代替ではない

## 保持したもの

- 6能力の意味、Docsリンク、公開境界、fixture / specification-shaped exampleの区別
- `time-placement`の90+15 fragmentation semanticsとBackend command direction
- README/OG、既存Docs詳細ページ、静的配信、認証/登録制限/法務/API/課金の導線
- `#173` freezeとrelease→main明示承認境界

## 残存する限界

- rail内のSVGはDocs図版を素材にしているため、細部文字はmobileで小さい
- stage間に明示的な矢印線はなく、順序は番号・proximity・next buttonへ依存する
- Hero/Manifesto/後半sectionは完全に別々の体系ではなく、静かなreading axisを共有している
- no-JS環境ではclick controlは動かない。内容閲覧は可能だが、水平scroll手段は環境へ依存する
- Chromiumではscrollbar thumbが常時表示されない環境がある。操作はbutton / keyboard / touch / trackpadで補っている
