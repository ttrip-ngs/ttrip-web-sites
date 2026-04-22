# TASKS

## 完了済み

- [x] Astro 6.x プロジェクト生成（minimal + TypeScript strict）
- [x] integrations 追加（@astrojs/mdx, @astrojs/sitemap, astro-pagefind）
- [x] 追加パッケージインストール（astro-og-canvas, @astrojs/rss, sharp 等）
- [x] Content Layer スキーマ作成（src/content.config.ts）
- [x] layouts 作成（BaseLayout, PostLayout）
- [x] components 作成（BaseHead, Header, Footer, PostCard, TagList, Search, Giscus, WebAnalytics）
- [x] pages 作成（index, posts/[...id], tags/index, tags/[tag], about, search, rss.xml, og/[...id]）
- [x] サンプル記事2本作成（hello-world.md, sample-mdx.mdx）
- [x] 設定ファイル作成（astro.config.mjs, wrangler.toml, .nvmrc, .prettierrc, eslint.config.mjs, .textlintrc.json, typos.toml, lychee.toml, lighthouserc.json）
- [x] public/_headers（セキュリティヘッダ・キャッシュ設定）
- [x] .github/workflows/ci.yml（品質チェック・ビルド・デプロイ・Lighthouse CI）
- [x] .github/dependabot.yml
- [x] .pre-commit-config.yaml
- [x] docs/ 仕様書作成（architecture.md, deployment.md, content-guideline.md）
- [x] ビルド動作確認（npm run build → 成功）

## 残タスク（セットアップ）

- [ ] git init / GitHub リポジトリ作成 / push
- [ ] pre-commit インストール（pre-commit install）
- [ ] GitHub Secrets 登録（CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, LHCI_GITHUB_APP_TOKEN）
- [ ] Cloudflare Pages プロジェクト作成（Direct Upload モード）
- [ ] ブランチ保護ルール設定（main / dev）

## 残タスク（設定値の埋め込み）

- [ ] astro.config.mjs / consts.ts / robots.txt / wrangler.toml / ci.yml の `yourdomain.com` / `my-blog` を実際の値に変更
- [ ] Giscus セットアップ（GitHub Discussions 有効化 → giscus.app でID取得）
- [ ] Cloudflare Web Analytics トークン取得
- [ ] OG 画像の日本語フォント対応（pages/og/[...id].ts の TODO 参照）

## 将来の改善（任意）

- [ ] OG 画像に日本語フォント（Noto Sans JP CJK）を埋め込む
- [ ] Lighthouse CI の LHCI GitHub App トークン設定
- [ ] PR クローズ時にプレビューデプロイを削除するワークフロー追加
- [ ] Dependabot の PR を自動マージする設定
