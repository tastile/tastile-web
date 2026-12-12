# Tastile key visual research — 2026-12

**このディレクトリは過去の研究資料として保持している。現在の提出方向ではなく、PR #331 review `6307794274` 以降の正本は [`../backend-concept-2026-12/`](../backend-concept-2026-12/README.md) である。**

このディレクトリは、#328 のために制作した独立したキービジュアル研究である。Web実装やサイト全体への展開はここでは行わない。現行の三列説明ダッシュボードを改良したものでもない。

**現在有効な研究は [`reference-study/`](reference-study/README.md) である。** PR #331 review `6293525227` により、以下の旧D4方向は不採用になった。Tiimo / Things / Final Cut Pro / Structured の実物参照準拠スタディ、Tastile独自候補、同縮尺比較、最新の独立批評は `reference-study/` を見る。旧A–E / D2–D4は不採用へ至った制作記録として残す。

## 旧採用方向 — 不採用

旧採用方向は **Execution Spiral**（`concept-d4-execution-spiral.png`）だったが、PR #331 review `6293525227` で不採用とされた。

![Execution Spiral](candidates/concept-d4-execution-spiral.png)

この方向では、主役をカレンダーや入力フォームではなく「いま実行している行動」に置く。中心にある現在の行動から、実行実績と中断、残り作業の再配置、動かせない生活の制約、人に残る判断が、一本の時間螺旋の上で関係づけられる。Tastileが予定を並べる道具ではなく、現実の実行を受けて先の構造を調整する execution-control system であることを、一枚の造形で伝える意図である。

最終画像は制作候補のコンセプトアートであり、製品画面のスクリーンショット、実エンジンの計測結果、顧客データ、一般提供中のUIではない。図中の作業名・時刻・分数は、この制作例の内部で一貫した合成データである。

## 何を主役に選んだか

| 候補 | 主役 | 判断 |
| --- | --- | --- |
| [A — Continuity](candidates/concept-a-continuity.png) | 変化を抜けて続く流れ | 勢いはあるが、通信・データ基盤の広告に見える。何の流れかがコピー依存。不採用。 |
| [B — Instrument](candidates/concept-b-instrument.png) | 次の一手を出す計器 | 最も惹かれるが、存在しない専用ハードウェアの広告に見える。ソフトウェアの提供価値を偽る危険があるため不採用。 |
| [C — Structure](candidates/concept-c-structure.png) | 生活要素がつくる構造 | 明るく記憶に残るが、色や形の役割が読めず、抽象ブランドビジュアルに留まる。不採用。 |
| [D — Execution Compass](candidates/concept-d-execution-compass.png) | いま取り組んでいる行動 | 製品固有性は最も高いが、時計・活動量計に見え、再配置と人の判断が曖昧。方向だけ採用し、形は改稿。 |
| [E — Life Field](candidates/concept-e-lifefield.png) | 日常生活の机 | 生活の手触りは最も強く、Tastileが日常を扱うことは伝わる。一方、手帳・習慣化ツールの広告に見え、実行制御の意味は薄い。色調と親しみだけ採用。 |
| [D2](candidates/concept-d2-execution-spiral.png) / [D3](candidates/concept-d3-execution-spiral.png) | 実行から再配置への時間螺旋 | 独立レビューで方向性が支持されたが、中断表示、移動元と移動先の接続、人の選択肢の分離に欠陥が残った。 |
| [D4 — Execution Spiral](candidates/concept-d4-execution-spiral.png) | 現在の行動と、実績を受けた未来の調整 | 旧採用方向。review `6293525227` により不採用。暗い同心円と注釈が、従来の言語依存の模式図を再発させた。 |

比較対象の旧README画像は [`reference-study/materials/product-usecase.png`](reference-study/materials/product-usecase.png) として研究資料内に保持している。読み込めば製品仕組みは分かるが、初見ではカレンダーと右側カードが先に入り、独立した視覚作品ではなく説明資料として扱う。

## 参考作品から借りた表現原理

第三者の著作物画像はリポジトリへ複製していない。調査対象はリンク先の実物であり、2026-12-11に各サイトのfirst viewportを1440×1000で確認した。

| 参考作品 | 実際に観察した表現 | Tastileへの変換 |
| --- | --- | --- |
| [Linear](https://linear.app/) | 最初の画面は暗い余白、大きな約束、下部に切り取られた実UI。要素数を抑え、一つの約束を最初に立てる。 | 一枚に全機能を並べない。主役を一つに絞り、説明カード群を排除した。 |
| [Raycast](https://www.raycast.com/) | 黒い余白の中央に短い約束と一つの赤い造形。UIを見せなくても製品の速度感と集中が伝わる。 | 単一の強い造形を使う。ただし抽象アイコンだけではTastile固有の意味にならないため、造形そのものに実行・中断・再配置の関係を入れた。 |
| [Ableton Live](https://www.ableton.com/en/live/) / [Session View manual](https://www.ableton.com/en/live-manual/12/session-view/) | Live 13の画面は「Mess. Obsess. Find focus.」のように、散らかりと集中の緊張をそのままブランド表現にする。Session Viewでは、個別clipの順序が固定されていなくても、musical timeは連続して進む。 | 生活の時間は連続し、その中で実行単位は柔軟に配置し直される、という考えを時間螺旋へ変換した。カレンダー格子を主役にしない理由はここから得た。 |
| [Teenage Engineering OP–1 field](https://teenage.engineering/products/op-1) | lowercaseの短いコピー、大きく切り取られた触感のある製品、統一された灰色の器に小さな色。制約のある楽器そのものが魅力になる。 | 触感と日常生活の温度を借りた。ただしB案のように存在しないハードウェアを見せることはしない。ソフトウェアの時間構造そのものを触れられそうな造形にする。 |

## 表現上の知見

1. **生活感だけでは製品固有性にならない。** Eは最も日常的で親しみがあるが、手帳や習慣化ツールに見える。Tastileでは「生活の題材」より「実行が未来をどう変えるか」を主役にする必要がある。
2. **計器だけでは誤解される。** Bの触感は強いが、実在しない物理製品を想像させる。Tastileの触感性はハードウェアの偽装ではなく、時間構造を触れる対象として描くことに使う。
3. **連続する時間と柔軟な行動を分ける。** AbletonのSession Viewから得た重要な知見である。時間は止まらず進み、行動の配置はその中で調整される。この分離が、自動time-blockingとの違いを視覚化する核になった。
4. **人の判断は確定済みの流れに混ぜない。** システムが移した残り作業と、人がまだ選んでいない分岐は、色・線・余白で分ける必要がある。
5. **カレンダーを見せなくても時間は表せる。** 曜日グリッドではなく、連続した螺旋・中断の切れ目・固定帯・移動矢印で時間の構造を表せる。

## 独立批評と採用判断

独立した cold review と product-fit review の原文抜粋は [independent-review.md](independent-review.md) に記録した。そこでは誘導なしの第一印象として、Aは「障害物があっても進み続ける」、Bは「触って回したくなる、上質な卓上ガジェット」、Eは「文具の広告みたいだけど、この青い線は何だろう」と読まれた。D系だけが、現在の行動・実行実績・再配置・人の判断を一枚の中に置けた。

D3時点で両 reviewer が「採用方向として成立する」と判断した。D4はその指摘に従い、残り作業であること、中断表示、矢印と移動先の接続、人の選択肢の区別、図版の拡大を修正したものだった。しかし人間レビューで不採用となり、AIレビューだけで採用方向を確定できないことが明示された。最新の参照準拠スタディと批評は [`reference-study/independent-review.md`](reference-study/independent-review.md) に記録する。

## 制作物の扱い

- 実寸: すべて 1440×900 PNG
- `candidates/`: 比較・批評に使った静止画
- `src/`: D系と合成用のレンダースクリプト
- A/B/C/Eは生成画像を素材にしたコンセプトアート、D系はSVGベースのオリジナル造形である
- 初期Dに残る `70m active` 表記は探索過程のラベルであり、#327の検証済み事実や公開用fixtureとして扱わない
- この段階では README、OG、Webサイト、既存 `UseCaseVisual` へ展開しない
- #329の実装は、新しい採用方向の人間受入後に別途行う
