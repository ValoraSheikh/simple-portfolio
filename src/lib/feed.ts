import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { marked } from 'marked';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { byDateDesc } from './format';

type FeedOptions = { full?: boolean };

export async function blogFeed(context: APIContext, { full = false }: FeedOptions = {}) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(byDateDesc);

  return rss({
    title: `${site.name} — Blog`,
    description: 'Notes on building things and learning in public.',
    site: context.site ?? site.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      ...(full ? { content: marked.parse(post.body ?? '') } : {}),
    })),
    customData: '<language>en-us</language>',
  });
}

