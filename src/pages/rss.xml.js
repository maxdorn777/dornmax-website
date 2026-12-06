import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET({site}) {
  const posts = (await getCollection('blog')).sort((a,b) => +b.data.pubDate - +a.data.pubDate);
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site,
    customData: '<language>de-DE</language>',
    items: posts.map(({id,data}) => ({
      title: data.title, description: data.description, pubDate: data.pubDate, link: '/blog/' + id + '/'
    }))
  });
}
