import fs from 'fs';
import path from 'path';

const prerenderedNotFoundPath = path.join(process.cwd(), 'dist', '404', 'index.html');
const notFoundPath = path.join(process.cwd(), 'dist', '404.html');

if (!fs.existsSync(prerenderedNotFoundPath)) {
  throw new Error(
    `Cannot publish 404 page because ${prerenderedNotFoundPath} does not exist. Ensure /404/ is prerendered.`
  );
}

fs.copyFileSync(prerenderedNotFoundPath, notFoundPath);
console.log('Prerendered 404 page published at dist/404.html');

const legacyProjectAliases = [
  {
    source: path.join(process.cwd(), 'dist', 'projects', 'VitaeContext', 'index.html'),
    target: path.join(process.cwd(), 'dist', 'projects', 'AgentKit_SEO', 'index.html'),
  },
];

for (const alias of legacyProjectAliases) {
  if (!fs.existsSync(alias.source)) {
    throw new Error(`Cannot publish legacy project alias because ${alias.source} does not exist.`);
  }

  fs.mkdirSync(path.dirname(alias.target), { recursive: true });
  fs.copyFileSync(alias.source, alias.target);
  console.log(`Legacy project alias published at ${alias.target}`);
}
