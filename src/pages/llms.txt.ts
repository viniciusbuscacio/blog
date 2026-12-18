import { getCollection } from 'astro:content';

export async function GET() {
  const posts = (await getCollection('posts'))
    .filter((post) => post.data.lang === 'pt')
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const lines = posts.map(
    (post) =>
      `- [${post.data.title}](https://viniciusbuscacio.blog/pt/${post.data.slug}/): ${post.data.description}`
  );
  const body = `# Vinicius Buscacio

> Blog técnico de Vinicius Buscacio, Cloud Solution Architect na Microsoft, em São Paulo. Escrevo sobre Microsoft Copilot, IA, Teams, tecnologia e outros temas. Posts curtos e diretos, publicados em português, inglês e espanhol — troque /pt/ por /en/ ou /es/ na URL para as outras versões.

## Posts

${lines.join('\n')}

## Feeds

- [RSS em português](https://viniciusbuscacio.blog/pt/rss.xml)
- [RSS em inglês](https://viniciusbuscacio.blog/en/rss.xml)
- [RSS em espanhol](https://viniciusbuscacio.blog/es/rss.xml)

## Sobre

- [Sobre mim](https://viniciusbuscacio.blog/pt/about/)
- [LinkedIn](https://www.linkedin.com/in/viniciusbuscacio/)
- [GitHub](https://github.com/viniciusbuscacio)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
