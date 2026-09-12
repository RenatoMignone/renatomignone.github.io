import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const vitePrerender = require('vite-plugin-prerender');
const Renderer = vitePrerender.PuppeteerRenderer;

const projectRoutes = fs
  .readdirSync(path.join(process.cwd(), 'src/resources/Projects'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => `/projects/${entry.name}/`)
  .sort();

const blogContentDir = path.join(process.cwd(), 'src/content/blog');
const blogRoutes = fs
  .readdirSync(blogContentDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => {
    const source = fs.readFileSync(path.join(blogContentDir, entry.name), 'utf8');
    const slug = source.match(/^slug:\s*["']?([^\s"']+)["']?\s*$/m)?.[1]
      || entry.name.replace(/\.md$/i, '');
    return `/blog/${encodeURIComponent(slug)}/`;
  })
  .sort();

export default defineConfig({
  base: '/',
  build: {
    target: 'es2019',
    modulePreload: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-helmet-async'],
          markdown: ['react-markdown', 'remark-gfm', 'rehype-raw'],
          syntax: ['react-syntax-highlighter'],
        },
      },
    },
  },
  plugins: [
    react(),
    vitePrerender({
      staticDir: path.join(process.cwd(), 'dist'),
      routes: [
        '/',
        '/404/',
        '/experience/',
        '/leadership-community/',
        '/projects/',
        '/education/',
        '/achievements/',
        '/blog/',
        ...blogRoutes,
        ...projectRoutes,
      ],
      renderer: new Renderer({
        renderAfterElementExists: '[data-prerender-ready]',
        timeout: 10000,
      }),
    }),
  ],
});
