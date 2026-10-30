import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { projectCatalog } from '../src/data/project-catalog.js';
import { featuredProjectKeys, projectBriefs } from '../src/data/project-briefs.js';
import { profileSections } from '../src/data/profile-story.js';
const read = file => fs.readFileSync(path.join('dist', file), 'utf8');
const origin = 'https://renatomignone.github.io';
const files = fs.readdirSync('dist', { recursive: true }).filter(f => String(f).endsWith('index.html'));
let checked = 0;
for (const file of files) {
  const html = read(file);
  if (/name="robots" content="noindex/.test(html)) continue;
  assert.match(html, /rel="describedby"[^>]*llms\.txt/, `${file}: discovery missing`);
  const alternate = html.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/);
  assert.ok(alternate, `${file}: Markdown alternate missing`);
  assert.ok(fs.existsSync(path.join('dist', alternate[1].replace(origin, ''))), `${file}: broken alternate`);
  assert.match(html, /For AI assistants:/, `${file}: visible discovery missing`);
  checked++;
}
const home = read('index.html');
assert.match(home, /Security Engineering &amp; Research/);
if (!fs.readdirSync('src/content/blog').some(file => file.endsWith('.md'))) assert.doesNotMatch(home.match(/<nav[\s\S]*?<\/nav>/)?.[0] || '', /href="\/blog\/"/);
assert.equal(featuredProjectKeys.length, 4);
let previous = -1;
for (const key of featuredProjectKeys) {
  const position = home.indexOf(`href="/projects/${key}/"`, home.indexOf('Selected projects'));
  assert.ok(position > previous, `Missing or misordered selected project: ${key}`); previous = position;
}
for (const p of projectCatalog) {
  const brief = projectBriefs[p.key];
  for (const key of ['problem', 'contribution', 'result', 'limitations']) assert.ok(brief?.[key], `${p.key}: ${key}`);
  const file = `projects/${p.key}/index.md`;
  assert.match(read(file), /# Technical documentation/);
  assert.ok(read(file).includes(brief.limitations));
}
const profile = read('profile.md');
for (const section of profileSections) assert.ok(profile.includes(section.body));
assert.match(read('education/index.html'), /110\/110 cum laude/);
assert.doesNotMatch(read('education/index.html'), /October 2026 expected/);
assert.doesNotMatch(read('experience/index.html'), /submitted to PKC|1,040\.052|16\.8%/);
assert.doesNotMatch(read('projects/AI_Agent_Hackathon/index.html'), /competition-winning/);
const hasPosts = fs.readdirSync('src/content/blog').some(file => file.endsWith('.md'));
if (!hasPosts) assert.match(read('blog/index.html'), /noindex, follow/);
assert.match(read('404.html'), /noindex/);
const sitemap = read('sitemap.xml');
assert.match(sitemap, /\/profile\//);
assert.doesNotMatch(sitemap, /404/);
if (!hasPosts) assert.doesNotMatch(sitemap, /<loc>[^<]*\/blog\/<\/loc>/);
for (const match of read('llms.txt').matchAll(/\]\((https:\/\/renatomignone.github.io\/[^)]+)\)/g)) {
  assert.ok(fs.existsSync(path.join('dist', match[1].replace(origin, ''))), `Broken llms.txt link: ${match[1]}`);
}
for (const file of ['profile.md', 'llms-full.txt', 'llms.txt']) {
  assert.doesNotMatch(read(file), /career-os|weak reject|application history|task-workspace|PKC 2027|1,264\.948/);
}
assert.ok(fs.existsSync('dist/projects/AgentKit_SEO/index.html'));
console.log(`Verified ${checked} prerendered pages, ${projectCatalog.length} project summaries, discovery links, factual corrections and privacy boundaries.`);
