# Signup gate 運用 runbook（web#258 / NF04-W07）

登録制御（招待制 + 登録上限 + 不正登録防止）の運用手順。実装の正本は
`src/lib/migrations/web-signup-gate.ts`（DB trigger）と
`src/shared/auth/signup-gate-store.ts` / `signup-gate-guard.ts` /
`src/app/api/admin/signup-gate/route.ts`。

## 権限モデル

- **呼び出し主体**: `TASTILE_SIGNUP_ADMIN_SECRET`（Infisical `/tastile/web`）を
  保持する operator のみ。`Authorization: Bearer <secret>` または
  `x-tastile-admin-secret` header で提示する。secret 未設定の環境では
  endpoint は常に 403（fail closed）。session cookie 経路は存在しない。
- **監査**: policy 変更・invite 発行/失効はすべて
  `web_signup_admin_audit` テーブルへ同一トランザクションで記録される
  （actor = `admin-api`）。
- **秘密の取り扱い**: invite `token` は発行レスポンスで一度だけ返り、
  DB には SHA-256 hash のみ保存される。ログ・再取得は不可。

## 通常運用

ベース URL は各環境のオリジン（例: `https://app.tastile.com`）。

### 現在の policy と invite 一覧（読み取り）

```sh
curl -s "$ORIGIN/api/admin/signup-gate" \
  -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" | jq
```

### policy 変更（招待制の ON/OFF、登録上限）

```sh
# 招待制 ON + 上限 10（初期設計目標。確定値は root#152 の実測待ち）
curl -s -X POST "$ORIGIN/api/admin/signup-gate" \
  -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" \
  -H "content-type: application/json" \
  -d '{"action":"set-policy","inviteRequired":true,"maxUsers":10}'

# 上限のみ解除（招待制は維持）
curl -s -X POST "$ORIGIN/api/admin/signup-gate" \
  -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" \
  -H "content-type: application/json" \
  -d '{"action":"set-policy","inviteRequired":true,"maxUsers":null}'
```

注意: `inviteRequired:false` は**公開登録の明示承認**を意味する。
root#141 / #155 の承認なしに設定しない。

### invite 発行

```sh
curl -s -X POST "$ORIGIN/api/admin/signup-gate" \
  -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" \
  -H "content-type: application/json" \
  -d '{"action":"issue-invite","email":"invitee@example.com","ttlSeconds":604800}'
# → {"invite":{"id":"...","email":"...","token":"<一度だけ表示>","expiresAt":"..."}}
```

- `token` を invitee へ帯域外で伝える（メール等）。signup 画面の
  「Invite token」欄に貼ると登録できる。
- 同一 email への再発行は旧 live invite を自動失効させる。
- TTL は 60 秒〜30 日。既定 7 日。

### invite 失効

```sh
curl -s -X POST "$ORIGIN/api/admin/signup-gate" \
  -H "authorization: Bearer $TASTILE_SIGNUP_ADMIN_SECRET" \
  -H "content-type: application/json" \
  -d '{"action":"revoke-invite","inviteId":"<uuid>"}'
```

## fail-closed の振る舞い（障害時の確認点）

- `web_signup_policy` 行が無い → 新規登録は DB trigger が拒否
  （既存ユーザーの login には影響しない。INSERT 時のみ発火）。
- gate schema 未適用 / ensure 失敗 → auth hook が例外を投げ登録失敗。
- 緊急の登録停止: `set-policy` で `inviteRequired:true, maxUsers:0`
  （cap 0 は全 NEW 登録を拒否）。復旧は `maxUsers` を適正値へ。

## 隔離開発環境での開放

ローカル / E2E 用に登録を開ける場合も **明示的な policy 設定**が必要
（seed は closed）。`setSignupPolicy({inviteRequired:false})` 相当を
`set-policy` API または直接 SQL で行う。環境変数による常時開放バイパスは
存在しない（fail-closed 維持のため意図的に未実装）。

## 既知の境界

- OAuth 登録は token を提示できないため、provider が検証した email
  （Google / Apple）を本人性の根拠とする。invite は email に紐づき
  trigger が原子的に消費する。
- DB への直接 INSERT はアプリ層 token 検査を経ないが、auth role 以外に
  `user` テーブルへの書き込み経路は存在しない（least-privilege 前提）。
- 実 BetterAuth 経由の E2E（実ブラウザでの登録→login）は #155 の
  RC 検証へ接続する。
