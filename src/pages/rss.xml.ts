import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, STORIES_ENABLED } from '../site.config';
import { excerpt, getNews, getStories, newsUrl, storyUrl } from '../lib/content';

export async function GET(context: APIContext) {
  const [stories, news] = await Promise.all([STORIES_ENABLED ? getStories() : [], getNews()]);
  const items = [
    ...news.map((n) => ({
      title: n.data.title,
      description: n.data.description ?? excerpt(n.body ?? '', 200),
      pubDate: n.data.publishDate,
      link: newsUrl(n.id),
      categories: n.data.category ? [n.data.category] : [],
    })),
    ...stories.map((s) => ({
      title: s.data.title,
      description: s.data.description,
      pubDate: s.data.publishDate,
      link: storyUrl(s.id),
      categories: s.data.genres,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: items.slice(0, 50),
    customData: `<language>${SITE.lang}</language>`,
  });
}
