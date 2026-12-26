# 静的サイトの本番配信と障害時の確認

対象は [tastile.app](https://tastile.app/) の公開情報。構成とルートの分担は [製品サイト](site.md) を参照。Pages へ載せるのは `site/dist` のみ。認証付き Web、API、受入環境、配布用ストレージの設定は扱わない。

## 初回の作成と切り替え

[Web #336](https://github.com/tastile/tastile-web/issues/336) で 2026-12-26 に実施。以下は UTC。通常の更新でこの手順を繰り返さない。

1. Cloudflare の対象ゾーン所有アカウントで Workers & Pages 一覧と Pages API を確認した。想定していたプロジェクトは存在せず、API は 8000007 を返した。頂点の既存レコードは旧サーバーを指すプロキシ済み A。トップ、ダウンロードページ、アイコンはいずれも HTTP 520 だった。
2. 初回作成と頂点の変更について明示承認を得た。追加課金を伴わない静的配信用に、アカウントの Pages Write のみを持つ短期トークンを発行して Infisical の管理用プロジェクトに登録した。DNS 編集権限はトークンに付与していない。
3. Pages API の `POST /accounts/{account_id}/pages/projects` に `{"name":"tastile-site","production_branch":"main"}` を送り、返った名前と本番ブランチを確認した。Direct Upload で配信し、まず [既定 URL](https://tastile-site.pages.dev/) で生成物との一致を確認した。
4. Pages の「カスタム ドメイン」から `tastile.app` を登録。変更プレビューで頂点の A 1件だけが `CNAME @ → tastile-site.pages.dev`（プロキシ済み、TTL 自動）になることを確認して適用した。ドメイン登録は 17:09:24。DNS だけを先行変更しない。[Cloudflare の手順](https://developers.cloudflare.com/pages/configuration/custom-domains/)
5. 検証中は一時的に 522 になった。DNS 画面で新しい CNAME を照合して Pages の「DNS レコードを確認」を実行。ドメイン・検証・証明書の有効化と正式 URL の応答を確認した。`www`、`app`、`api`、`download`、Workers ルート、Access は変更していない。

## 対象と配信結果

| 項目 | 初回配信の値 |
| --- | --- |
| 正式タグ | [v1.1.0](https://github.com/tastile/tastile-web/releases/tag/v1.1.0) の実コミット `aec06964ece441907e4951b899e53f30b6941337` |
| ビルド元 | main `b6c942427021c82f1c5ace1c3db407c1372a5aff`。タグと同じ Git tree |
| OpenAPI | `ae0be14a22c53fad6c0081ba7da124a60275f179` |
| ツール | Bun 1.4.2、Wrangler 4.135.0 |
| 本番デプロイ | 17:08:06、production、main、[d453334f-33a4-4142-adb2-aedc7169830e](https://d453334f.tastile-site.pages.dev/) |
| 成果物 | 68ページ、404、静的資産7点、`_headers`、`_redirects` の計78ファイル |
| 一覧の SHA-256 | `ca012e14f39f417f64e57fc371d9b4142384d4648b70f4c9b1cd8f09b05a5e1b` |

OpenAPI 同期で型定義に差分が生じたので初回は `commit_dirty=true` とした。タグから別の空の出力先で再生成し、全78ファイルが一致した。Wrangler は Pages 出力先のないアプリ用設定を使用せず、明示したディレクトリを配信した。

17:11:54 以降、正式 URL、既定 URL、デプロイ固有 URL の各ホストで下表と `/ja/`、`/assets/site.css` が HTTP 200、リダイレクトなしで一致した。

| パス | SHA-256 |
| --- | --- |
| `/` | `8bfa870d50e99770a44c60869cd98f5ec0f6b32fe97ed238fee4bd475d2e881a` |
| `/download/` | `011b5d273dd01619020823b239dc14ace01294f3599e855f6b50d7965f6790d6` |
| `/icon-192.png` | `36e19947b141382a4e73a0958f5932fd40349c2fcabd872054d3c859f70e41d5` |

正式 URL の公開ファイル76件を確認した。通常75件は HTTP 200、存在しないパスは 404。73件は本文が完全一致した。プライバシー、利用規約、特商法の3ページは Cloudflare のメール保護用リンクとスクリプトだけが差分であり、Chrome で連絡先4か所の表示を照合した。

## 既存プロジェクトの更新

クリーンなチェックアウトで対象コミットと submodule の固定先を確認する。初回の再現には上の正式タグを使う。出力先に古いファイルがある場合は新しい作業場所を使う。ビルドに管理用トークンを渡さない。

```sh
git rev-parse HEAD
git submodule update --init openapi
git submodule status openapi
bun install --frozen-lockfile
bun run sync:openapi
bun run site:build
git status --short
(cd site/dist && find . -type f -print | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256)
```

本番反映の前に Pages のプロジェクト名、本番ブランチ、現在のデプロイ ID を記録し、差し戻し先を確保する。コミットと生成物の対応を検証する。新規の外部公開、DNS、ルート、アクセス制御の変更は個別の承認が必要。配信だけであればドメイン設定を操作しない。

配信権限を持つ実行者が、対象の Cloudflare アカウント ID と Infisical プロジェクト ID を環境に指定する。管理用プロジェクトは `tastile-edge-admin`、環境は `prod`。短期トークンの有効期限を事前に確認し、切れていたら同一権限で更新する。トレースやデバッグログを有効にしない。次は承認済みコミットの本番反映例。

```sh
(
  set -eu
  : "${CLOUDFLARE_ACCOUNT_ID:?}" "${INFISICAL_PROJECT_ID:?}"
  export CLOUDFLARE_ACCOUNT_ID
  CLOUDFLARE_API_TOKEN="$(infisical secrets get CLOUDFLARE_API_TOKEN \
    --domain=https://secrets.rebuildup.dev --projectId="$INFISICAL_PROJECT_ID" \
    --env=prod --path=/provisioning --expand=false --include-imports=false --silent --plain)"
  : "${CLOUDFLARE_API_TOKEN:?}"
  export CLOUDFLARE_API_TOKEN
  node_modules/.bin/wrangler pages deploy site/dist --project-name=tastile-site \
    --branch=main --commit-hash="$(git rev-parse HEAD)"
)
```

Pages の Production 表示と API の `canonical_deployment` で ID、environment、branch、commit_hash、latest_stage.status を照合する。デプロイ固有 URL のホストを `DEPLOY_HOST` に入れ、次を実行する。転送で 200 になったケースは成功扱いにしない。

```sh
(
  set -eu
  for host in "${DEPLOY_HOST:?}" tastile-site.pages.dev tastile.app; do
    for file in index.html download/index.html icon-192.png; do
      url="https://$host/${file%index.html}"
      echo "$url"
      code=$(curl --compressed --max-time 30 -sS -o /dev/null -w '%{http_code}' "$url")
      test "$code" = 200
      curl --compressed --max-time 30 -fsS "$url" | cmp - "site/dist/$file"
    done
  done
)
```

ブラウザで英語・日本語のトップと配布ページから実際の導線もたどる。言語設定で JavaScript が言語別パスへ移動する。障害時は時刻、URL、HTTP ステータス、Location、CF-Ray を控え、ホストごとの差を切り分ける。

## 復旧判断

- 配信内容の不具合は、Pages の本番デプロイ履歴から検証済みの直前版へロールバックし、正式 URL を再確認する。初回のように前版がなければ検証済みの静的成果物を再配信する。停止した旧オリジンへ戻さない。
- Pages の2ホストだけが正常なら、ゾーンの頂点とカスタムドメインの状態、SSL、Workers ルートを確認する。変更前に対象、影響、復旧先を示し承認を得る。
- アプリの別ホストでのエラーは Pages と分けて扱う。受入環境やステージングへの差し替え、Access の解除、承認のないアプリ公開は行わない。

## 公開サイトからアプリに遷移すると 520 になる事象

[Web #351](https://github.com/tastile/tastile-web/issues/351) で 2026-12-26 に調査した。公開サイトの一般提供範囲は [提供条件](https://tastile.app/pricing/) と [機能ごとの提供状況](https://tastile.app/docs/availability/) に従う。認証付きサービスを一般公開する承認はない。[先行稼働の受入条件](https://github.com/tastile/tastile-root/issues/165) と [公開経路の契約](https://github.com/tastile/tastile-root/issues/144) は受入用の接続と公開用の接続を分けている。

- 初回配信の HTML では、ヘッダーのログイン、フッターの Web アプリ、配布ページの「アプリを開く」がアプリホストの `/login` を直接指していた。英語 PC の操作は 17:20:42 に 520（Ray `a701c1f5bd48a3a1`）、日本語モバイルの操作は 17:21:10 に 520（Ray `a701c2a90ffb1476`）。「ドキュメントを見る」は PC・モバイルともに資料を指していた。静的ビルドスクリプトの旧ボタン置換処理は実際のメニューに適用されていなかった。
- 頂点の `/login` を直接要求した場合は、既存の `_redirects` により 302 で同じアプリホストへ移動する。頂点切り替え前にも別ホストで 520 を観測している。
- Cloudflare DNS 画面でアプリのプロキシ済み A が [廃止した AWS 環境](https://github.com/tastile/tastile-root/issues/102) の[旧オリジン](https://github.com/tastile/tastile-root/blob/main/docs/plans/2026-11-11-t01-operational-stack-located.md) のままであることを確認した。受入用 Tunnel は別ホストで、アプリ本番ホストに一致する Workers ルートはない。障害箇所は旧オリジンへの経路。解放後の IP の所有者やそこでの応答内容は確認していない。
- 公開情報の閲覧、サンプル、CLI リリースへのリンクを維持し、提供していないログインを静的ページから案内しない。リリース後に削除されたブランチに依存する根拠リンクは、公開タグ上のファイルに固定する。
- 既存の直リンクは復旧対象外。アプリと API を再開する場合は所有権を確認したバックエンド、認証・認可、稼働監視と切り戻し先を用意し、対象ホストの変更を別途承認する。旧 IP を切り戻し先にせず、障害時は承認済みの安全な待機先へ戻す。公開サイトの導線を復活させる前に利用対象と実ログイン結果を確認する。
