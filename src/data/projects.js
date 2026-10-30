import { projectCatalog } from './project-catalog.js';
import { projectBriefs } from './project-briefs.js';
const markdownModules = import.meta.glob('../resources/Projects/*/README.md', {
  query: '?raw',
  import: 'default',
});

const projectImageModules = import.meta.glob(
  [
    '../resources/Projects/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG,GIF,WEBP,AVIF,SVG}',
    '../resources/Projects/**/.*/**/*.{png,jpg,jpeg,gif,webp,avif,svg,PNG,JPG,JPEG,GIF,WEBP,AVIF,SVG}',
  ],
  {
    eager: true,
    import: 'default',
  }
);

function isRelativeReference(reference) {
  return (
    Boolean(reference) &&
    !reference.startsWith('http://') &&
    !reference.startsWith('https://') &&
    !reference.startsWith('mailto:') &&
    !reference.startsWith('#') &&
    !reference.startsWith('data:') &&
    !reference.startsWith('/')
  );
}

function splitReference(reference) {
  let pathname = reference;
  let search = '';
  let hash = '';

  const hashIndex = pathname.indexOf('#');
  if (hashIndex !== -1) {
    hash = pathname.slice(hashIndex);
    pathname = pathname.slice(0, hashIndex);
  }

  const queryIndex = pathname.indexOf('?');
  if (queryIndex !== -1) {
    search = pathname.slice(queryIndex);
    pathname = pathname.slice(0, queryIndex);
  }

  return { pathname, search, hash };
}

function normalizeProjectPath(pathname) {
  let normalized = pathname.trim();

  while (normalized.startsWith('./')) {
    normalized = normalized.slice(2);
  }

  return normalized;
}

function toGitHubRawReference(reference, github, githubBranch = 'main') {
  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);

  if (!normalizedPath || !github) {
    return reference;
  }

  const match = github.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match) {
    return reference;
  }

  const owner = match[1];
  const repository = match[2].replace(/\.git$/i, '');
  const encodedPath = encodeURI(normalizedPath);

  return `https://raw.githubusercontent.com/${owner}/${repository}/${githubBranch}/${encodedPath}${search}${hash}`;
}

function resolveProjectImageReference(folderName, reference, github, githubBranch = 'main') {
  if (!isRelativeReference(reference)) {
    return reference;
  }

  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);
  const key = `../resources/Projects/${folderName}/${normalizedPath}`;
  const resolved = projectImageModules[key];

  if (!resolved) {
    if (github) {
      return toGitHubRawReference(reference, github, githubBranch);
    }
    return null;
  }

  return `${resolved}${search}${hash}`;
}

function toGitHubReference(reference, github, githubBranch = 'main') {
  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);

  if (!normalizedPath) {
    return github;
  }

  const cleanPath = normalizedPath.replace(/\/+$/, '');
  const isDirectory = normalizedPath.endsWith('/') || !cleanPath.split('/').pop().includes('.');
  const route = isDirectory ? 'tree' : 'blob';
  const encodedPath = encodeURI(cleanPath);

  if (!encodedPath) {
    return `${github}/${route}/${githubBranch}${search}${hash}`;
  }

  return `${github}/${route}/${githubBranch}/${encodedPath}${search}${hash}`;
}

function resolveLinkReference(folderName, reference, github, githubBranch = 'main') {
  if (!isRelativeReference(reference) || !github) {
    return reference;
  }

  const { pathname, search, hash } = splitReference(reference);
  const normalizedPath = normalizeProjectPath(pathname);
  const localImage = projectImageModules[`../resources/Projects/${folderName}/${normalizedPath}`];

  if (localImage) {
    return `${localImage}${search}${hash}`;
  }

  return toGitHubReference(reference, github, githubBranch);
}

function rewriteMarkdownReferences(folderName, markdown, github, githubBranch = 'main') {
  let rewritten = markdown;

  // Markdown image syntax: ![alt](path)
  rewritten = rewritten.replace(/!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (full, alt, src, trailing) => {
    const resolved = resolveProjectImageReference(folderName, src, github, githubBranch);
    if (!resolved || resolved === src) {
      return full;
    }

    return `![${alt}](${resolved}${trailing || ''})`;
  });

  // Markdown link syntax: [label](path) (excluding image entries)
  rewritten = rewritten.replace(/\[([^\]]+)\]\(([^)\s]+)([^)]*)\)/g, (full, label, href, trailing, offset, source) => {
    if (offset > 0 && source[offset - 1] === '!') {
      return full;
    }

    const resolved = resolveLinkReference(folderName, href, github, githubBranch);
    if (!resolved || resolved === href) {
      return full;
    }

    return `[${label}](${resolved}${trailing || ''})`;
  });

  // Inline HTML image tags: <img src="path" ...>
  rewritten = rewritten.replace(/<img([^>]*?)src=(['"])(.*?)\2([^>]*)>/gi, (full, before, quote, src, after) => {
    const resolved = resolveProjectImageReference(folderName, src, github, githubBranch);
    if (!resolved || resolved === src) {
      return full;
    }

    return `<img${before}src=${quote}${resolved}${quote}${after}>`;
  });

  // Inline HTML anchor tags: <a href="path" ...>
  rewritten = rewritten.replace(/<a([^>]*?)href=(['"])(.*?)\2([^>]*)>/gi, (full, before, quote, href, after) => {
    const resolved = resolveLinkReference(folderName, href, github, githubBranch);
    if (!resolved || resolved === href) {
      return full;
    }

    return `<a${before}href=${quote}${resolved}${quote}${after}>`;
  });

  return rewritten;
}

function getMarkdown(folderName, github, githubBranch = 'main') {
  const key = `../resources/Projects/${folderName}/README.md`;
  const loadMarkdown = markdownModules[key];

  if (!loadMarkdown) {
    return '# Not found\nNo README available for this project.';
  }

  return loadMarkdown().then((markdown) => rewriteMarkdownReferences(folderName, markdown, github, githubBranch));
}

export async function loadProjectMarkdown(projectKey, github, githubBranch) {
  return getMarkdown(projectKey, github, githubBranch);
}

function getGitHubPreviewImage(github) {
  if (!github) {
    return null;
  }

  const match = github.match(/^https?:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match) {
    return null;
  }

  const owner = match[1];
  const repository = match[2].replace(/\.git$/i, '');

  return `https://opengraph.githubassets.com/1/${owner}/${repository}`;
}

const previews = import.meta.glob('../resources/**/*.{webp,png}', { eager: true, import: 'default' });
export const projects = projectCatalog.map((project) => ({
  ...project,
  ...projectBriefs[project.key],
  preview: project.preview || project.summary,
  previewImage: previews[`../resources/${project.previewImage}`] || getGitHubPreviewImage(project.github),
  previewImageAlt: project.previewImageAlt || `${project.name} repository preview`,
  previewImageWidth: 1200,
  previewImageHeight: 630,
}));
