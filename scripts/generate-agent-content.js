import fs from 'node:fs';
import path from 'node:path';
import { profile, bio, experience, leadership, education, achievements } from '../src/data/public-content.js';
import { profileMarkdown, contentReviewedAt } from '../src/data/profile-story.js';
import { projectCatalog } from '../src/data/project-catalog.js';
import { projectBriefs, featuredProjectKeys } from '../src/data/project-briefs.js';
const origin = 'https://renatomignone.github.io';
const projects = projectCatalog.map(p => ({ ...p, ...projectBriefs[p.key] }));
const url = p => origin + p;
const route = p => p.routePath || `/projects/${encodeURIComponent(p.key)}/`;
function write(file, body) {
  const target = path.join('dist', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, body.trim() + '\n');
}
function document(title, canonical, body) {
  return `# ${title}\n\nCanonical: ${url(canonical)}\nEditorial review: ${contentReviewedAt}\n\n${body}`;
}
function mediaUrl(href) {
  if (href.startsWith('project:')) {
    return `https://github.com/RenatoMignone/renatomignone.github.io/blob/main/src/resources/Projects/${href.slice(8)}`;
  }
  return href.startsWith('/') ? url(href) : href;
}
function entry(item) {
  const heading = item.role || item.degree || item.title;
  const links = [item.logo, ...(item.mediaLinks || [])].filter(l => l?.href).map(l => `[${l.alt || 'Source'}](${mediaUrl(l.href)})`);
  if (item.link) links.unshift(`[${item.linkLabel || 'Source'}](${item.link})`);
  return `## ${heading}\n\n${[item.org || item.institution, item.period || item.date, item.location, item.grade, item.subtitle].filter(Boolean).join(' · ')}\n\n${item.description || ''}\n\n${[...(item.bullets || []), ...(item.highlights || [])].map(b => '- ' + b).join('\n')}\n\n${item.courses?.map(c => `- ${c.name}: ${c.grade}`).join('\n') || ''}\n\n${links.join(' · ')}`;
}
function brief(p) {
  return `## ${p.name}\n\n${p.summary}\n\n${[['Problem', p.problem], ['Contribution', p.contribution], ['Result', p.result], ['Scope and limitations', p.limitations]].map(([k,v]) => `**${k}:** ${v}`).join('\n\n')}\n\n**Technologies:** ${p.tags.join(', ')}\n\n[Project](${url(route(p))}) · [Repository](${p.github})${p.homepage ? ` · [Website](${p.homepage})` : ''}${(p.resources || []).map(l => ` · [${l.label}](${l.href})`).join('')}`;
}
const sections = [
  ['experience', 'Experience', experience],
  ['leadership-community', 'Leadership & Community', leadership],
  ['education', 'Education', education],
  ['achievements', 'Achievements', achievements],
];
write('profile.md', document('Renato Mignone: professional background', '/profile/', profileMarkdown));
write('index.md', document(profile.siteTitle, '/', `${profile.currentRole}\n\n${bio}\n\n[Full professional background](${url('/profile/')})\n\n${featuredProjectKeys.map(key => brief(projects.find(p => p.key === key))).join('\n\n')}\n\n[From LLMs to Secure Agents](${url('/projects/From-LLMs-to-Secure-Agents/')})\n\n${profile.links.map(l => `[${l.label}](${l.href})`).join(' · ')}`));
for (const [slug, title, items] of sections) write(`${slug}/index.md`, document(title, `/${slug}/`, items.map(entry).join('\n\n')));
write('projects/index.md', document('Projects', '/projects/', projects.map(brief).join('\n\n')));
// Preserve the documentation while resolving relative URLs against the actual source repository.
function resolveReadme(source, p) {
  const base = `${p.github}/blob/${p.githubBranch || 'main'}/`;
  const resolve = (ref, image = false) => {
    if (/^(?:[a-z]+:|\/\/|#)/i.test(ref)) return ref;
    const resolved = new URL(ref, base).href;
    return image ? resolved.replace('github.com/', 'raw.githubusercontent.com/').replace('/blob/', '/') : resolved;
  };
  return source.replace(/(!?\[[^\]]*\]\()([^\s)]+)([^)]*\))/g, (_, before, ref, after) => before + resolve(ref, before.startsWith('!')) + after)
    .replace(/((?:src|href)=["'])([^"']+)(["'])/gi, (_, before, ref, after) => before + resolve(ref, before.toLowerCase().startsWith('src')) + after);
}
for (const p of projects) {
  const readme = fs.readFileSync(`src/resources/Projects/${p.key}/README.md`, 'utf8');
  write(`${route(p)}index.md`, document(p.name, route(p), `${brief(p)}\n\n# Technical documentation\n\n${resolveReadme(readme, p)}`));
}
const posts = fs.readdirSync('src/content/blog').filter(f => f.endsWith('.md'));
write('blog/index.md', document('Blog', '/blog/', posts.length ? posts.map(f => fs.readFileSync(`src/content/blog/${f}`, 'utf8')).join('\n\n') : 'No articles published yet.'));
for (const file of posts) {
  const source = fs.readFileSync(`src/content/blog/${file}`, 'utf8');
  const slug = source.match(/^slug:\s*["']?([^\s"']+)/m)?.[1] || file.slice(0,-3);
  write(`blog/${slug}/index.md`, document(slug, `/blog/${slug}/`, source));
}
const coreLinks = [
  ['Full professional background', '/profile.md', 'Start here for the story, experience, direction and evidence boundaries.'],
  ['Complete professional context', '/llms-full.txt', 'One-file profile with experience, education and all project summaries.'],
  ['Homepage', '/index.md', 'Short introduction and selected projects.'],
  ...sections.map(([slug, title]) => [title, `/${slug}/index.md`, `Public ${title.toLowerCase()} records.`]),
  ['Projects', '/projects/index.md', 'Problem, contribution, results, scope and source links for every project.'],
];
write('llms.txt', `# Renato Mignone\n\n> ${profile.currentRole}\n\nEnglish-language public professional context. Editorial review: ${contentReviewedAt}.\n\n${profile.journey}\n\n${profile.labHistory} Before that, I worked on privacy-preserving authorization at Huawei Research in Düsseldorf. Project summaries distinguish academic work, prototypes and demonstrated results.\n\n## Professional context\n\n${coreLinks.map(([name, href, note]) => `- [${name}](${url(href)}): ${note}`).join('\n')}\n\n## Selected project documentation\n\n${featuredProjectKeys.map(key => projects.find(p => p.key === key)).map(p => `- [${p.name}](${url(route(p) + 'index.md')}): ${p.problem}`).join('\n')}\n\n## Optional\n\n- [From LLMs to Secure Agents](${url('/projects/From-LLMs-to-Secure-Agents/index.md')}): Educational guide in development.\n- [Sitemap](${url('/sitemap.xml')}): Canonical HTML pages.\n`);
write('llms-full.txt', document('Renato Mignone: complete professional context', '/profile/', `${profileMarkdown}\n\n${sections.map(([, title, items]) => `# ${title}\n\n${items.map(entry).join('\n\n')}`).join('\n\n')}\n\n# Project summaries\n\n${projects.map(brief).join('\n\n')}`));
console.log(`Generated agent context and Markdown for ${projects.length} projects.`);
