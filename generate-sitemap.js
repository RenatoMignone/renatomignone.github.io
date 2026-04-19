import fs from 'fs';
import path from 'path';

function generateSitemap() {
  const baseUrl = 'https://renatomignone.github.io';
  const currentDate = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    { url: '/', priority: 1.0, changefreq: 'weekly' },
    { url: '/experience/', priority: 0.9, changefreq: 'weekly' },
    { url: '/projects/', priority: 0.9, changefreq: 'weekly' },
    { url: '/education/', priority: 0.8, changefreq: 'weekly' },
    { url: '/achievements/', priority: 0.8, changefreq: 'weekly' },
    { url: '/blog/', priority: 0.6, changefreq: 'monthly' },
    { url: '/Achievements/files/', priority: 0.4, changefreq: 'monthly' }
  ];

  const projectsDir = path.join(process.cwd(), 'src/resources/Projects');
  let projectRoutes = [];
  
  try {
    const folders = fs.readdirSync(projectsDir, { withFileTypes: true });
    projectRoutes = folders
      .filter((entry) => entry.isDirectory())
      .map((entry) => ({
        url: `/projects/${encodeURIComponent(entry.name)}/`,
        priority: 0.7,
        changefreq: 'monthly'
      }));
  } catch (error) {
    console.error('Error reading projects directory:', error);
  }

  const allRoutes = [...staticRoutes, ...projectRoutes];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${currentDate}</lastmod>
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
