---
title: はじめての記事
description: このブログを開設しました。Astro と Cloudflare Pages で構築した git-centric なブログです。
publishedAt: 2026-04-22
tags:
  - ブログ
  - Astro
draft: false
---

このブログを開設しました。

## 使用している技術

このブログは以下の技術スタックで構築されています。

- **Astro 6**: コンテンツ中心サイト向けの静的サイトジェネレータ
- **Cloudflare Pages**: 無料・高速なホスティング
- **GitHub Actions**: CI/CD パイプライン
- **Pagefind**: 全文検索（サーバー不要）
- **Giscus**: GitHub Discussions ベースのコメント機能

## git-centric なワークフロー

記事の執筆・公開は次の流れで行います。

1. Markdown ファイルを作成
2. git commit / push
3. GitHub Actions が品質チェック
4. Cloudflare Pages にデプロイ

シンプルで完全に自動化されたフローです。
