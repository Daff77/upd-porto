import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Load the same TypeScript content and asset imports as the app, without a listener.
const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { PROJECTS } = await vite.ssrLoadModule('/content/projects.ts');
  const { NOTES } = await vite.ssrLoadModule('/content/notes.ts');
  const html = await readFile('dist/index.html', 'utf8');
  const origin = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).origin;
  const pages = [
    [
      'about',
      'About',
      'Education, achievements, technical skills and campus activities at UIN Sunan Ampel Surabaya.',
    ],
    [
      'contact',
      'Contact',
      'Contact Daffa about software engineering internships, full-stack development or applied machine learning.',
    ],
    [
      'projects',
      'Projects',
      'Explore mobile apps, camera services, web prototypes and machine learning experiments.',
    ],
    [
      'writing',
      'Engineering notes',
      'Short articles on mobile sync, camera services, checkout retries and image classification.',
    ],
    ...PROJECTS.map((p) => [`project/${p.id}`, p.name, p.summary]),
    ...NOTES.map((n) => [`writing/${n.slug}`, n.title, n.summary]),
  ];
  const escape = (value) =>
    value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const urls = [origin + '/'];
  for (const [path, label, summary] of pages) {
    if (!/^(?:[a-z-]+\/)?[a-z0-9-]+$/.test(path)) throw new Error('Invalid route ' + path);
    const url = origin + '/' + path;
    urls.push(url);
    const title = escape(label + ' · Daffa Danendra Fairuzza');
    const page = html
      .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
      .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + title)
      .replace(
        /((?:name="description"|property="og:description") content=")[^"]*/g,
        (_, prefix) => prefix + escape(summary),
      )
      .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*/g, (_, prefix) => prefix + url)
      .replace(
        'property="og:type" content="website"',
        path.startsWith('writing/')
          ? 'property="og:type" content="article"'
          : 'property="og:type" content="website"',
      );
    await mkdir('dist/' + path, { recursive: true });
    await writeFile(`dist/${path}/index.html`, page);
  }
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>\n`,
  );
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
} finally {
  await vite.close();
}
