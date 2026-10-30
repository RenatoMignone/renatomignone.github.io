import { execFileSync } from 'node:child_process';
import fs from 'fs';
import path from 'path';

function resolveLastModFromSources(sources = []) {
  try {
    const result = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...sources], { encoding: 'utf8' }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(result) ? result : null;
  } catch { return null; }
}

function generateSitemap() {
  const baseUrl = 'https://renatomignone.github.io';

  const staticRoutes = [
    { url: '/profile/', priority: 0.9, changefreq: 'monthly', sources: ['src/data/profile-story.js', 'src/data/public-content.js'] },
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
      url: '/leadership-community/',
      priority: 0.9,
      changefreq: 'weekly',
      sources: ['src/components/LeadershipCommunity.jsx', 'src/components/TimelineEntries.jsx', 'src/data/content.js'],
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
      priority: 0.8,
      changefreq: 'weekly',
      sources: ['src/components/Blog.jsx', 'src/components/BlogPost.jsx', 'src/data/blog.js'],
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

  const blogDir = path.join(process.cwd(), 'src/content/blog');
  let blogRoutes = [];

  try {
    const files = fs.readdirSync(blogDir, { withFileTypes: true });
    blogRoutes = files
      .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
      .sort((left, right) => left.name.localeCompare(right.name))
      .map((entry) => {
        const relativePath = `src/content/blog/${entry.name}`;
        const source = fs.readFileSync(path.join(process.cwd(), relativePath), 'utf8');
        const slug = source.match(/^slug:\s*["']?([^\s"']+)["']?\s*$/m)?.[1]
          || entry.name.replace(/\.md$/i, '');

        return {
          url: `/blog/${encodeURIComponent(slug)}/`,
          priority: 0.7,
          changefreq: 'monthly',
          sources: [relativePath],
        };
      });
  } catch (error) {
    console.error('Error reading blog directory:', error);
  }

  const allRoutes = [...staticRoutes.filter(route => route.url !== '/blog/' || blogRoutes.length > 0), ...projectRoutes, ...blogRoutes].map((route) => ({
    ...route,
    lastmod: resolveLastModFromSources([...route.sources, 'src/data/public-content.js', 'src/data/project-catalog.js', 'src/data/project-briefs.js']),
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

  const publicDir = path.join(process.cwd(), 'dist');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }
  
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml);
  console.log('Sitemap successfully generated!');
}

generateSitemap();
