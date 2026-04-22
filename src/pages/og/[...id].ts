import { OGImageRoute } from 'astro-og-canvas';
import { getCollection } from 'astro:content';

const posts = await getCollection('posts', ({ data }) => !data.draft);

const pages = Object.fromEntries(
  posts.map((post) => [
    post.id,
    {
      title: post.data.title,
      description: post.data.description,
    },
  ])
);

export const { getStaticPaths, GET } = await OGImageRoute({
  param: 'id',
  pages,
  getImageOptions: (_path, page: (typeof pages)[string]) => ({
    title: page.title,
    description: page.description,
    bgGradient: [[255, 255, 255]],
    border: { color: [59, 130, 246], width: 8, side: 'inline-start' },
    padding: 60,
    // TODO: 日本語フォントを追加する場合は fonts オプションにフォントデータを渡す
    // fonts: [{ name: 'NotoSansJP', data: fontData, weight: 400 }],
  }),
});
