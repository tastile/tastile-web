# tastile 製品サイト (静的サイト)

NF04-W05 (tastile-web#256)。製品サイト / LP を Cloudflare Pages Free の静的配信へ
移し、Core API や Next.js アプリが停止していても製品情報を表示できるようにする。

## 境界

| 配信先 | 対象パス | 内容 |
| --- | --- | --- |
| Cloudflare Pages (本ディレクトリの生成物) | `/`, `/pricing`, `/download`, `/docs`, `/docs/sample`, `/docs/api`, `/docs/availability`, `/docs/features/*`, `/privacy`, `/terms`, `/tokushoho` | 認証・課金・Core API に依存しない公開プロダクト情報 |
| Next.js アプリ (既存デプロイ) | `/login`, `/auth/*`, `/dashboard`, `/app`, `/cli`, `/api/*` | セッション・Better Auth・Stripe・Core API が必要なすべて |

- 静的サイトは `src/app/` の実ページコンポーネントと i18n 辞書を
  `react-dom/server` でレンダリングして生成する (`scripts/build/staticSite.mts`)。
  コピーは `src/` が正本であり、静的側へ複製しない。
- locale はパスベース: `en` は接頭辞なし (`/pricing/`)、それ以外は
  `/{locale}/...` (`/ja/pricing/`)。legal 3 ページはアプリと同じく英語のみ。
- `/login` などアプリ専用パスは `_redirects` で `TASTILE_SITE_APP_ORIGIN`
  (既定 `https://app.tastile.app`) へ 302 する。転送先の稼働は保証しない。一般提供前のため、
  静的ページのナビとフッターからログインを案内しない。配布ページでは提供状況へ案内する。

## ビルド

```bash
bun run site:build
# site/dist/ を生成し、公開ページのリンクを検証する。
```

環境変数:

- `TASTILE_SITE_APP_ORIGIN` — アプリ側 origin。未指定時は
  `https://app.tastile.app`。staging 等へ出す場合は必ず指定する。

## デプロイ (Cloudflare Pages Free)

本番は `tastile-site` の `main`。初回作成、承認済みの頂点 DNS 切り替え、更新と復旧は
[Pages の運用記録](pages-operations.md) を参照する。アプリと API の公開は別途承認を要する。

## 含まれないもの

- `/api/*` — API 本体。`/docs/api/` は公開用の静的な説明ページ。
- `/login`, `/auth/*`, `/dashboard`, `/app`, `/cli` — 認証・アプリ機能。
- Google Analytics / DemoSiteBanner — アプリ layout 側の要素であり、
  静的サイトには含めない。
