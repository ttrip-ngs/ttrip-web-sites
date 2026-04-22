# アーキテクチャ概要

## 技術スタック

| コンポーネント | 採用技術 | 備考 |
| --- | --- | --- |
| SSG | Astro 6.x | Content Layer API (glob loader) |
| コンテンツ | Markdown / MDX | src/content/posts/ 配下 |
| ホスティング | Cloudflare Pages (Direct Upload) | Git 連携は使用しない |
| CI/CD | GitHub Actions | ビルド・デプロイ・品質チェックを一本化 |
| デプロイ | wrangler pages deploy | ブランチ名で production/preview を切替 |
| 全文検索 | Pagefind | ビルド時インデックス、サーバー不要 |
| コメント | Giscus | GitHub Discussions ベース |
| OG画像 | astro-og-canvas | ビルド時に静的生成 |
| アナリティクス | Cloudflare Web Analytics | Cookieレス |

## CI/CD フロー

```
push/PR
  │
  ├─ lint (ESLint, Prettier)
  ├─ typecheck (astro check, tsc)
  ├─ textlint (日本語文章チェック)
  ├─ typos (スペルチェック)
  └─ gitleaks (シークレットスキャン)
       │
       ▼ (全て通過)
      build (npm run build → dist/)
       │
       ├─ deploy-preview (PR 時: --branch=pr-N)
       │    └─ lighthouse CI
       └─ deploy-production (main push 時: --branch=main)
            └─ lighthouse CI
```

## ディレクトリ構造

```
/
├── .github/workflows/  GitHub Actions ワークフロー
├── src/
│   ├── content.config.ts  Content Collections スキーマ (Astro 5+ 新位置)
│   ├── content/posts/     記事ファイル (.md / .mdx)
│   ├── components/        Astro コンポーネント
│   ├── layouts/           ページレイアウト
│   ├── pages/             ルーティング
│   └── styles/            グローバル CSS
├── public/                静的アセット
├── docs/                  仕様書（このファイル）
└── memo/history/          作業履歴（git 管理外）
```

## Content Collections スキーマ

記事ファイルは `src/content/posts/` 配下に配置。

フロントマター必須フィールド:
- `title` (string, max 80)
- `description` (string, max 160)
- `publishedAt` (date)

任意フィールド:
- `updatedAt` (date)
- `tags` (string[])
- `draft` (boolean, default false)
- `heroImage` (image)
- `ogImage` (string, OG 画像の手動パス)

## ブランチ運用

- `main`: 本番（Cloudflare Pages production）
- `dev`: 統合ブランチ（各 feature/* からの PR 先）
- `feature/<topic>-<YYYYMMDD>`: 作業ブランチ

## TODO（設定が必要な項目）

- [ ] `astro.config.mjs` の `site` を独自ドメインに変更
- [ ] `src/consts.ts` の各定数（SITE_TITLE, GISCUS_*, CF_WEB_ANALYTICS_TOKEN）を設定
- [ ] `wrangler.toml` の `name` を Cloudflare Pages プロジェクト名に変更
- [ ] `public/robots.txt` の sitemap URL を独自ドメインに変更
- [ ] `.github/workflows/ci.yml` 内の `my-blog` と `yourdomain.com` を実際の値に変更
- [ ] GitHub Secrets に `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `LHCI_GITHUB_APP_TOKEN` を登録
- [ ] Giscus のセットアップ（GitHub Discussions 有効化 → giscus.app でID取得）
- [ ] OG 画像の日本語フォント対応（src/pages/og/[...id].png.ts の TODO コメント参照）
