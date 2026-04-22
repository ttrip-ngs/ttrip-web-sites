# デプロイメント手順

## 初回セットアップ

### 1. Cloudflare API トークン発行

Cloudflare ダッシュボード → My Profile → API Tokens → Create Token

- Template: Custom token
- Permissions: Account / Cloudflare Pages / Edit
- Account Resources: 対象アカウントのみに限定

### 2. Cloudflare Pages プロジェクト作成 (Direct Upload モード)

```bash
npx wrangler login
npx wrangler pages project create <project-name> --production-branch=main
```

ダッシュボードから操作する場合: Workers & Pages → Create → Pages → Upload assets

※ Git 連携（Connect to Git）は選択しない。二重ビルドになる。

### 3. GitHub Secrets の登録

リポジトリ → Settings → Secrets and variables → Actions → New repository secret

- `CLOUDFLARE_API_TOKEN`: 手順1で発行したトークン
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare ダッシュボードの右サイドバーで確認
- `LHCI_GITHUB_APP_TOKEN`: Lighthouse CI GitHub App をインストールして取得（任意）

### 4. ブランチ保護ルール

リポジトリ → Settings → Branches → Add branch protection rule

- `main`: Require status checks (CI/Deployが必須), Require review
- `dev`: Require status checks (CI が必須)

### 5. 独自ドメイン接続

Cloudflare Pages → プロジェクト → Custom domains → Add a custom domain

- ネームサーバが Cloudflare 管理下: 自動設定
- 外部 DNS の場合: `<project>.pages.dev` への CNAME を手動作成

## 通常のデプロイフロー

```
git checkout dev
git pull
git checkout -b feature/<topic>-<YYYYMMDD>
# 開発・執筆
git add <files>
git commit -m "記事を追加: <タイトル>"
git push origin feature/<topic>-<YYYYMMDD>
# GitHub でPR作成（dev へ）
# CI が通ったら dev にマージ
# dev から main へ PR → マージで本番デプロイ
```

## ロールバック

Cloudflare ダッシュボード → Pages → プロジェクト → Deployments → Rollback ボタン

## Giscus の設定

1. GitHub リポジトリの Settings → General → Features → Discussions を有効化
2. https://giscus.app/ でリポジトリを入力し、カテゴリ・IDを取得
3. `src/consts.ts` の `GISCUS_*` 定数を設定

## Cloudflare Web Analytics の設定

1. Cloudflare ダッシュボード → Analytics & Logs → Web Analytics → Add a site
2. 取得したトークンを `src/consts.ts` の `CF_WEB_ANALYTICS_TOKEN` に設定
