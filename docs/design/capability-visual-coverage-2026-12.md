# 能力別ビジュアル coverage と参照比較

最終更新: 2026-12-13

## 目的

#328 / #329 の要求に対し、公開サイト・機能詳細・README・OG が「既存2図の再掲」ではなく、Tastileの能力ごとに固有の問いと視覚構成を持つことを確認する。各図は公開合成例または製品意味の説明であり、production telemetry、customer data、measured solver output、general availability の証拠ではない。

## 参照作品との実物比較

比較の一次記録は `docs/design/backend-concept-2026-12/evidence-map.md` に残す。今回の6系統とHome mosaicへ適用した判断は次の通り。

| 参照 | 実物から借用した原理 | Tastileへの置換 | 採用しなかったもの |
| --- | --- | --- | --- |
| OR-Tools Job Shop | 時間軸・長さ・色を解の検証に使い、分数を同じ尺度で比較する | time placement の60/45/105と残り90+15、execution の23+47=70と未充足20 | solver性能、唯一解、最適性の主張 |
| Temporal EDA / Saga | イベントと派生評価を分け、履歴を消さず因果を追えるようにする | execution facts、completion rule、replanning の before/after | replay、Saga、分散システム保証の借用 |
| Inngest durable execution | primitiveを宣言・発生・実行・評価の段階へ分解する | Backend/API の materialize → resolve → derive と micro-transformation | コード記法、retry semanticsの借用 |
| Timefold explainability | 置けない理由を量や制約の関係として説明する | deep clean 105が分断された90+15へ入らない理由、capacity conflict | score体系、最適化エンジン同等性の主張 |

比較結果、Tastileでは「図を装飾ではなく関係の証拠として使う」「最適性を主張しない」「事実と派生結果を分ける」「収まらない理由を隠さない」を共通原則にした。

## visual coverage 対応表

| ページ / section | 説明対象 | ビジュアル | データ・意味の根拠 |
| --- | --- | --- | --- |
| Home / Hero | 生活上の要求がCoreで時間構造へ解決され、容量不足も見えること | 既存 `ResolutionVisual` | 公開合成fixture。合計240分、45〜90分、金曜23:59、平日19:00–22:00、土曜の固定150/空き30/必要45 |
| Home / Manifesto | 予定と実行事実の分離、中断を含む継続 | 既存 `ExecutionVisual` | 木曜19:00–20:30計画、19:12開始、19:35–19:45中断、20:32終了、活動70/未充足20 |
| Home / Product meaning | 宣言・生成・解決・実行・調整・Coreという6能力をDocs遷移前に概観できること | 新規 `HomeCapabilityVisual` / `HomeCapabilityMobileVisual` による非対称mosaic | 旧6テキスト行を廃止。時間配置を主役に据え、requirements/recurring/execution/replanning/backendを大小・段差・前後関係で配置。mobileでは詳細compactの縮小ではなく短尺のmobile専用図を使用 |
| Docs index | 能力間の関係と読み進める地図 | 概要図 + 各index rowの `HomeCapabilityVisual` | 概要図だけへ文章一覧を足す構成を避け、各能力行自体に視覚入口を持たせる |
| Docs sample | 公開合成weekの全体、実行、要件、反復、評価、再調整の流れ | 既存2図 + 新規 `RequirementsConstraintsVisual` / `RecurringGenerationVisual` / `ExecutionCompletionVisual` / `ReplanningDecisionVisual` | `LIFE_SCENARIO` とfixture boundary。測定済みsolver出力や自動繰越しの主張はしない |
| `/docs/features/task-constraints` | 所要量・区画長・時間帯・期限・優先度・保護時間が一つの要求へ合成されること | 新規 `RequirementsConstraintsVisual` full / compact | レポート240分、45〜90分、平日夜、金曜23:59、高優先度、保護される予定 |
| `/docs/features/recurring-generation` | 一つの宣言から期間内の発生が生成され、発生と配置は別であること | 新規 `RecurringGenerationVisual` full / compact | 火/木07:10・30分・学期内。期間外は生成されず、発生の一部だけが配置される |
| `/docs/features/time-placement` | 同じ時間資源への複数要求・固定条件の競合、配置と未配置 | 新規 `TimePlacementVisual` full / compact | 独立した局所例。固定通話19:30–20:00、夕食準備60、洗濯45、大掃除105。60+45は120分側へ入り、残り90+15は合計105でも連続105ではない。唯一解・最適解・実測solver出力ではないことを明示 |
| `/docs/features/execution-lifecycle` | 予定、実際の開始・中断・再開・終了、実働量、完了評価の区別 | 新規 `ExecutionCompletionVisual` full / compact | 計画90、活動23+47=70、未充足20。事実と実行開始時ルールからの導出を分離 |
| `/docs/features/replanning` | 過去の事実と固定条件を保ち、未来の候補だけが再評価され、残る競合が人の判断へ返ること | 新規 `ReplanningDecisionVisual` full / compact | before/afterの2フレーム、新規固定予定、終了済み領域の保護、容量競合。自動繰越しは主張しない |
| `/docs/features/api-clients` | Coreが宣言・事実・変更からEffective/read modelを導き、clientが再計算しないこと | 新規 `BackendApiVisual` full / compact | materialize / resolve / derive のmicro-transformation、effective state、read models、read/sync/API、web/native/API consumers。client commandはclientからCore入力へ戻る方向を図内で示す |
| README | 製品システム全体を短時間で把握できること | 更新 `tastile-explanation-readme.svg/png` | `render-public-assets.mjs` で生成。system chainとclient boundaryを媒体向けに再構成 |
| OG / social preview | 外部共有時に製品概念とCore中心構造が分かること | 更新 `tastile-og.svg/png` | 同上。dark media向けに密度と余白を調整 |

## 最終実描画

静的site build後の `site/dist` をHTTP配信し、Playwrightで撮影した。撮影は `reducedMotion: "reduce"` で行い、動きに依存しない状態でも関係が読めることを確認した。19件すべてHTTP 200、console error 0、page error 0、request failure 0、broken image相当の失敗 0、外部request 0、水平overflowなしだった。JPEGは撮影証跡であり、製品画像本体ではない。

| 対象 | 状態 | 実描画 |
| --- | --- | --- |
| Home | desktop EN light | [renders/home-desktop-en-light.jpg](renders/home-desktop-en-light.jpg) |
| Home | mobile JA light | [renders/home-mobile-ja-light.jpg](renders/home-mobile-ja-light.jpg) |
| Home | desktop EN dark | [renders/home-desktop-en-dark.jpg](renders/home-desktop-en-dark.jpg) |
| Docs index | desktop JA light | [renders/docs-index-desktop-ja-light.jpg](renders/docs-index-desktop-ja-light.jpg) |
| Docs index | mobile EN light | [renders/docs-index-mobile-en-light.jpg](renders/docs-index-mobile-en-light.jpg) |
| Docs sample | desktop EN light | [renders/sample-desktop-en-light.jpg](renders/sample-desktop-en-light.jpg) |
| Docs sample | mobile JA light | [renders/sample-mobile-ja-light.jpg](renders/sample-mobile-ja-light.jpg) |
| task-constraints | desktop EN light / mobile JA light | [renders/feature-task-constraints-desktop-en-light.jpg](renders/feature-task-constraints-desktop-en-light.jpg) / [renders/feature-task-constraints-mobile-ja-light.jpg](renders/feature-task-constraints-mobile-ja-light.jpg) |
| recurring-generation | desktop EN light / mobile JA light | [renders/feature-recurring-generation-desktop-en-light.jpg](renders/feature-recurring-generation-desktop-en-light.jpg) / [renders/feature-recurring-generation-mobile-ja-light.jpg](renders/feature-recurring-generation-mobile-ja-light.jpg) |
| time-placement | desktop EN light / mobile JA light | [renders/feature-time-placement-desktop-en-light.jpg](renders/feature-time-placement-desktop-en-light.jpg) / [renders/feature-time-placement-mobile-ja-light.jpg](renders/feature-time-placement-mobile-ja-light.jpg) |
| execution-lifecycle | desktop EN light / mobile JA light | [renders/feature-execution-lifecycle-desktop-en-light.jpg](renders/feature-execution-lifecycle-desktop-en-light.jpg) / [renders/feature-execution-lifecycle-mobile-ja-light.jpg](renders/feature-execution-lifecycle-mobile-ja-light.jpg) |
| replanning | desktop EN light / mobile JA light | [renders/feature-replanning-desktop-en-light.jpg](renders/feature-replanning-desktop-en-light.jpg) / [renders/feature-replanning-mobile-ja-light.jpg](renders/feature-replanning-mobile-ja-light.jpg) |
| api-clients | desktop EN light / mobile JA light | [renders/feature-api-clients-desktop-en-light.jpg](renders/feature-api-clients-desktop-en-light.jpg) / [renders/feature-api-clients-mobile-ja-light.jpg](renders/feature-api-clients-mobile-ja-light.jpg) |

## 実描画レビュー結果

独立したrendered reviewでは、2026-12-13時点の最終sourceについて、time-placementの入力矢印が尺度ラベルや要求ラベルへ重なる問題、Home backend command loopが`changes`ラベルへ重なる問題、赤い未配置カード内のpadding不足が指摘された。これらを修正した scoped re-check ではCritical / Importantは残らなかった。AIレビューは最終承認ではなく、欠陥発見の証拠として扱う。最終修正後に静的site buildと19件の描画証跡を再生成した。

mobileではfeature pageの6機能図とSample補助図をfull版の縮小ではなく縦型compact SVGへ切り替えた。Homeではさらに短いmobile専用図を使い、詳細compactをそのまま縦積みしない。compact版は情報を削るが、各能力の固有関係（合成、反復、競合、評価、before/after、変換）は残す。

## 制作契約への対応

- 各能力図は同じ色規則を共有するが、構成原理は異なる。requirementsは制約の合成、recurringは反復展開、placementは時間資源競合、executionは事実と評価の分離、replanningはbefore/afterの状態差、Backendは変換と投影である。
- 文字を排除せず、図内の短いラベルとページ本文を併用する。API referenceや法務など文字に適した情報は図形化していない。
- recurringとreplanningでは接続線のdash movementを意味のある生成・再評価の方向へ限定した。静止時および `prefers-reduced-motion` でも関係線自体は残る。
- 図はSVG/HTML/CSS/Reactの編集可能な実装であり、screenshotやfake UIではない。
- 詳細ページでは共通テンプレートの文字だけを差し替えるのではなく、各ページ先頭に能力固有の図を置き、sample episode・責務分界・証拠へ接続した。

## 残る限界

- Homeのmobile版は6能力を短い専用図で示すが、ページ全体は依然として長い。desktop execution cardは他カードより余白が多めで、一部の図内注記はmobileでは最小級である。
- placementの例はCore solverの実測出力ではなく、制約関係を説明するための公開合成例である。
- Backend/API図は具体的な変換方向を示すが、endpoint referenceそのものではない。endpoint名は従来どおり文字のtechnical referenceに残す。read/sync/APIはCoreからclient側へ、commandはclientからCore入力へ戻る方向として図内に描く。
- task-constraintsの60/90は総量240の分割例であり、図だけでは全量配置の証明には見えない。
