import fs from 'fs';
import path from 'path';

function toIsoDate(timestampMs) {
  return new Date(timestampMs).toISOString().split('T')[0];
}

function resolveLastModFromSources(sources = []) {
  const modificationTimes = sources
    .map((relativePath) => path.join(process.cwd(), relativePath))
    .filter((absolutePath) => fs.existsSync(absolutePath))
    .map((absolutePath) => fs.statSync(absolutePath).mtimeMs)
    .filter((mtimeMs) => Number.isFinite(mtimeMs));

  if (!modificationTimes.length) {
    return null;
  }

  return toIsoDate(Math.max(...modificationTimes));
}

function generateSitemap() {
  const baseUrl = 'https://renatomignone.github.io';

  const staticRoutes = [
    {
      url: '/',
      priority: 1.0,
      changefreq: 'weekly',
      sources: ['index.html', 'src/App.jsx', 'src/components/About.jsx', 'src/data/content.js'],
    },
    {
      url: '/experience/',
      priority: 0.9,
      changefreq: 'weekly',
      sources: ['src/components/Experience.jsx', 'src/data/content.js'],
    },
    {
      url: '/projects/',
      priority: 0.9,
      changefreq: 'weekly',
      sources: ['src/components/ProjectList.jsx', 'src/data/projects.js'],
    },
    {
      url: '/education/',
      priority: 0.8,
      changefreq: 'weekly',
      sources: ['src/components/Education.jsx', 'src/data/content.js'],
    },
    {
      url: '/achievements/',
      priority: 0.8,
      changefreq: 'weekly',
      sources: ['src/components/Achievements.jsx', 'src/data/content.js'],
    },
    {
      url: '/blog/',
      priority: 0.6,
      changefreq: 'monthly',
      sources: ['src/components/Blog.jsx'],
    },
  ];

  const projectsDir = path.join(process.cwd(), 'src/resources/Projects');
  let projectRoutes = [];

  try {
    const folders = fs.readdirSync(projectsDir, { withFileTypes: true });
    projectRoutes = folders
      .filter((entry) => entry.isDirectory())
      .sort((left, right) => left.name.localeCompare(right.name))
      .map((entry) => ({
        url: `/projects/${encodeURIComponent(entry.name)}/`,
        priority: 0.7,
        changefreq: 'monthly',
        sources: [`src/resources/Projects/${entry.name}/README.md`],
      }));
  } catch (error) {
    console.error('Error reading projects directory:', error);
  }

  const allRoutes = [...staticRoutes, ...projectRoutes].map((route) => ({
    ...route,
    lastmod: resolveLastModFromSources(route.sources),
  }));

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url>
    <loc>${baseUrl}${route.url}</loc>
${route.lastmod ? `    <lastmod>${route.lastmod}</lastmod>` : ''}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`).join('\n')}
</urlset>`;

  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }
  
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
  console.log('Sitemap successfully generated!');
}

generateSitemap();
