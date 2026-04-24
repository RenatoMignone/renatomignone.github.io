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
