import { getCollection } from 'astro:content';
import { languages, type Lang } from '../../i18n';

export function getStaticPaths() {
  return Object.keys(languages).map((lang) => ({ params: { lang } }));
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET({ params }: { params: { lang: Lang } }) {
  const lang = params.lang;
  const posts = (await getCollection('posts'))
    .filter((post) => post.data.lang === lang)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const items = posts
    .map((post) => {
      const url = `https://viniciusbuscacio.blog/${lang}/${post.data.slug}/`;
      return `    <item>\n      <title>${esc(post.data.title)}</title>\n      <link>${url}</link>\n      <guid>${url}</guid>\n      <description>${esc(post.data.description)}</description>\n      <pubDate>${post.data.date.toUTCString()}</pubDate>\n    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n  <channel>\n    <title>Vinicius Buscacio</title>\n    <link>https://viniciusbuscacio.blog/${lang}/</link>\n    <description>Microsoft Copilot, IA, Teams, tecnologia e outros temas</description>\n    <language>${lang}</language>\n${items}\n  </channel>\n</rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
