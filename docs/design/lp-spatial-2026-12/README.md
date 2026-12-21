# LP空間設計の実装証跡 — 2026-12

対象はHome (`/`) の空間構成である。#329「2026-12-16 最終候補確認の局所修正」とreview `6341841218`と`6364706643`に対し、成立済みの960px / 672px / 1280px / viewportの幅階層と可逆操作を保ち、mobileの理解単位、連続図の意味、後半の収束だけを修正した。幅の再設計やコンセプト研究には戻っていない。

## 採用した構成

capability journeyは、公開用に合成した一つの語学レビューを追う幅3300pxの視覚空間である。火・木07:10・30分という一つの宣言が、反復発生、時間配置、実行の事実と未充足、未来配置の再評価、Coreへの入力とread modelの出力へ連続して姿を変える。scroll-jackingはなく、通常のvertical scrollは奪わない。

同一合成例の意味は次の対応で示す。

- 宣言: `30m`、火/木、学期、優先度が一つの宣言へ集約される
- 発生: 一つの反復宣言から火・木のoccurrenceが枝分かれし、将来の発生は破線で示す
- 配置: 固定時間、配置済み`07:10 · 30m`、後続の空きを同じ火・木の行で示す
- 実行: 計画30分に対し、中断を挟んだ`11m + 12m`の活動と`7m`の未充足を同じ尺で示す
- 再調整: `fact`と`fixed`は動かさず、`future`だけが再評価対象であることを示す
- Core/client: `declare / fact / change`がCoreへ入り、CoreがEffectiveとread modelを導出し、clientが描画してcommandを返す方向を矢印で示す

日本語版の曜日、学期、優先度、固定、空き、配置、中断、活動、未充足は日本語語彙を使う。`Core`、`Effective`、`read model`、`command`などの技術語だけを残す。

## 幅階層の保持

基準幅はLPローカルに分離し、共通のapp/docs `layout-shell`は変更していない。

| 用途 | desktop 1440での実測 | viewport比 | x |
| --- | ---: | ---: | ---: |
| Hero / 通常コンテンツ軸 | 960px | 0.667 | 240 |
| 読み物軸 | 672px | 0.467 | 384 |
| Hero visual / wide axis | 1280px | 0.889 | 80 |
| capability journey container | 1440px | 1.000 | 0 |

## 最終実描画

desktop/mobile、英日のHome全体は次の4点である。

| desktop EN | desktop JA | mobile EN | mobile JA |
| --- | --- | --- | --- |
| ![Home desktop EN](home-desktop-en-final.jpg) | ![Home desktop JA](home-desktop-ja-final.jpg) | ![Home mobile EN](home-mobile-en-final.jpg) | ![Home mobile JA](home-mobile-ja-final.jpg) |

| Journey start | Journey middle | Journey end |
| --- | --- | --- |
| ![journey start](journey-desktop-start.jpg) | ![journey middle](journey-desktop-middle.jpg) | ![journey end](journey-desktop-end.jpg) |

mobileの各操作位置では、宣言、反復発生、配置、実行、再調整、Core/clientがそれぞれ読めるまとまりとして viewport に入る。stage 4では`未充足7分`まで収め、stage 6ではCore図とcommand説明を収め、真の終端`2910`では最後のcaptionと詳細リンクもviewport内へ入る。代表は次の通りである。

| 発生 | 配置 | 実行 |
| --- | --- | --- |
| ![mobile generation](journey-mobile-stage-2.jpg) | ![mobile placement](journey-mobile-stage-3.jpg) | ![mobile execution](journey-mobile-stage-4.jpg) |

| 再調整 | Core/client直前 | Core/client終端 |
| --- | --- | --- |
| ![mobile replanning](journey-mobile-stage-5.jpg) | ![mobile core stop](journey-mobile-stage-6.jpg) | ![mobile core end](journey-mobile-end.png) |

ENの390pxでもstage 0–7を確認した。EN maxで`Core derives Effective + read model`の左端だけが欠けたため、ENのCore注釈のみ15px右へ寄せた。JAの位置と他の図版は変更していない。代表は次の通りである。

| EN実行 | EN Core/client直前 | EN Core/client終端 |
| --- | --- | --- |
| ![EN mobile execution](journey-mobile-en-stage-4.jpg) | ![EN mobile core stop](journey-mobile-en-stage-6.jpg) | ![EN mobile core end](journey-mobile-en-end.jpg) |

ENの全段階は[stage 0](journey-mobile-en-stage-0.jpg)、[stage 1](journey-mobile-en-stage-1.jpg)、[stage 2](journey-mobile-en-stage-2.jpg)、[stage 3](journey-mobile-en-stage-3.jpg)、[stage 4](journey-mobile-en-stage-4.jpg)、[stage 5](journey-mobile-en-stage-5.jpg)、[stage 6](journey-mobile-en-stage-6.jpg)、[stage 7 / max](journey-mobile-en-stage-7.jpg)に保存した。`en-readability-proof.json`では、各段階のrequired textとdetail linkがすべてviewport内である。

## 操作の往復実測

`interaction-result.json`は、更新headの静的実描画に対するPlaywright実測である。desktop viewportは1440×1000、mobile viewportは390×844、reduced motionを有効化している。

| 条件 | forward実測 | backward実測 | 端点 |
| --- | --- | --- | --- |
| desktop direct load | `0 → 240 → 710 → 1180 → 1650 → 1860` | `1860 → 1650 → 1180 → 710 → 240 → 0` | 始端prev disabled / 終端next disabled |
| mobile direct load | `0 → 20 → 563 → 1107 → 1650 → 2193 → 2737 → 2910` | `2910 → 2737 → 2193 → 1650 → 1107 → 563 → 20 → 0` | 始端prev disabled / 終端next disabled |
| desktop after internal navigation | `0 → 240 → 710 → 1180 → 1650 → 1860` | `1860 → 1650 → 1180 → 710 → 240 → 0` | direct loadと同一 |

重複停止、desktopの`1650`欠落、mobileの`2737`欠落、真の`0`へ戻れない状態、終端でnextが有効なまま止まる状態はない。前後buttonは固定割合ではなく、rail内の`data-journey-stop`から得た一意な実位置へ移動し、`0`と`max`を端点として扱う。

`input-proof.json`では、keyboard ArrowRightで`0 → 37`、reduced motion環境のnext操作で最初のsemantic stop`240`へ到達し、mobile touch swipeで`0 → 1026`へ移動した。`prefers-reduced-motion`ではrailの`scroll-behavior`を`auto`へ切り替える。

## JavaScriptなしの境界

no-JSではbuttonを表示しない。server-rendered railは残り、`tabIndex=0`のfocusableな水平scroll領域として閲覧できる。`nojs-home.jpg`と`capture-proof.json`でcontrols hidden / rail exists / focusable / text visibleを確認した。

root `loading.tsx`を削除した影響を公開LP以外へ広げないため、認証後app、dashboard、cli、auth配下には共有の`LoadingFallback`を使うroute-local loadingを戻した。公開marketing/docsはspinnerだけのfallbackを持たず、app側の遷移表示は除去しない。

## 後半の収束

Heroの英語見出しは`Life’s requirements,`を一行に保ち、accent部を`resolved into / executable structure.`の2行へ収めた。Manifestoは大見出しの階層を保ちながら過度なサイズを下げた。

能力説明の後は、長いPricing/Availability/FAQ/CTAの反復を続けず、短い利用条件サマリ、公開/利用条件に関する後半FAQ、次に読む導線へ収束した。最終CTAからは直前の公開情報・利用条件・免責を繰り返すpromise listとmicro-infoを除き、次の行動とDocs/Availability導線だけを残す。Availability、無認証Docs、図の正確性、料金未確定の注意、法務/API導線は削除していない。

## 局所検証

更新headで実施した scoped verification は次の通りである。既済の全体テスト、E2E、`build:prod`、release checkpoint journalは反復していない。

- `bunx tsc --noEmit`: exit 0
- scoped ESLint: exit 0
- `bunx vitest run src/features/marketing/ui/PricingTeaser.test.tsx`: 2 tests passed
- `bun run site:build`: exit 0
- desktop/mobile、英日Home: horizontal overflow 0、console errors 0、external requests 0 — 成立済み証跡を継承 (`matrix-proof.json`)
- JA mobile stage 4/6/maxのrequired textとdetail link: viewport内 — 成立済み証跡を継承 (`local-readability-proof.json`)
- EN mobile stage 0–7のrequired textとdetail link: viewport内 (`en-readability-proof.json`)
- `bun run doctor`: `no-nested-component-definition` / `no-unstable-nested-components` 0件、`CapabilityJourney`指摘0件。全体exit 1は既存の非対象指摘による
- 静的HTML内の`api.tastile.app`、localhost、外部font/CDN参照: 0件
- `git diff --check`: exit 0

## 参照と公開境界

参照は構成原理の確認に限定し、コピーやUIを移植していない。第三者の画面写真は再配布権限を確認できないため、公開Git treeから`reference-linear.jpg`、`reference-stripe.jpg`、`reference-inngest.jpg`を削除し、原参照リンクと観察記録へ置き換えた。履歴rewriteはしていない。

| Reference | 観察した構造 | Tastileへの翻訳 |
| --- | --- | --- |
| [Linear](https://linear.app/) | 狭いreading axisから製品visualの大きな面へ移し、後半で機能集合へ収束する | Heroの狭い軸からwide visual、full-width journeyへ段階を設けた |
| [Stripe](https://stripe.com/) | viewport端まで使うvisual面と、小さな本文幅の落差で製品の規模感を作る | 背景ではなく時間構造そのものをviewport幅へ出した |
| [Inngest](https://www.inngest.com/) | 機構を断面図と工程の連続として説明し、装飾カードの一覧にしない | 宣言からCore/clientまでを一つの探索空間として扱った |

## 保持したものと限界

保持したものは6能力のDocs導線、公開fixtureと仕様例の区別、90+15 fragmentation semantics、command client→Core / read・sync Core→client、静的配信、認証/登録制限/法務/API/課金の導線、`#173` freezeとrelease→main明示承認境界である。

限界は、合成ケースが語学レビューに絞られるためreportの240分例を同じ図では展開していないこと、railの3300px全体を一度に俯瞰できないこと、mobileでは連続図を読むために水平探索が必要なことである。全能力の詳細粒度はDocs詳細ページが担う。AIによる受入判定を最終承認として扱わない。
