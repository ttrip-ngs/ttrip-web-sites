# コンテンツ作成ガイドライン

## 記事ファイルの配置

`src/content/posts/` 配下に Markdown (`*.md`) または MDX (`*.mdx`) ファイルとして配置する。

ファイル名が記事の URL になる（例: `hello-world.md` → `/posts/hello-world`）。

## フロントマター

```yaml
---
title: 記事タイトル（80文字以内）
description: 記事の概要（160文字以内）。OGP やカード表示に使用。
publishedAt: 2026-04-22
updatedAt: 2026-04-23 # 任意
tags:
  - タグ1
  - タグ2
draft: false # true にすると本番で非表示
heroImage: ../../assets/hero.jpg # 任意
ogImage: /og/custom.png # 任意（省略時は自動生成）
---
```

## 記事執筆フロー

リポジトリは public なので、**push した内容は誰でも閲覧できる**。
下書き段階の内容を非公開にするため、**完成するまでローカルのみで執筆し、push しない**運用とする。

```
ローカルで執筆（push しない）
  ↓ 完成
git checkout -b feature/post-<slug>-<YYYYMMDD>
git add src/content/posts/<slug>.md
git commit -m "記事を追加: <タイトル>"
git push origin feature/post-<slug>-<YYYYMMDD>
  ↓
PR を dev へ → CI 確認 → マージ → main へ PR → 本番公開
```

- `draft: true` フラグはローカル確認用として使っても良いが、**隠蔽の手段ではない**（push すれば GitHub 上で見える）
- ローカル確認: `npm run dev`（draft 記事も表示される）
- 本番確認: `npm run build && npm run preview`（draft 記事は除外される）

## 画像の配置

- 記事内で使う画像は `src/assets/` 配下に配置し、`astro:assets` で最適化する
- 外部画像は直接 URL を使用
- OG 画像は自動生成されるが、`ogImage` フィールドで手動指定も可能

## コードブロック

言語を指定するとシンタックスハイライトが有効になる:

````markdown
```typescript
const greeting = 'こんにちは';
```
````

Shiki が対応している言語は https://shiki.style/languages で確認できる。
