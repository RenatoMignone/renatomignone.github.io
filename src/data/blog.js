const postModules = import.meta.glob('../content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function unquote(value) {
  const trimmed = value.trim();
  const first = trimmed[0];
  const last = trimmed[trimmed.length - 1];

  if ((first === '"' && last === '"') || (first === "'" && last === "'")) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

function parseFrontmatter(source, filePath) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`Blog post ${filePath} must begin with YAML-style frontmatter.`);
  }

  const metadata = {};
  let listKey = null;

  match[1].split(/\r?\n/).forEach((line) => {
    const listItem = line.match(/^\s*-\s+(.+)$/);

    if (listItem && listKey) {
      metadata[listKey].push(unquote(listItem[1]));
      return;
    }

    const field = line.match(/^([a-zA-Z][a-zA-Z0-9_-]*):\s*(.*)$/);
    if (!field) {
      return;
    }

    const [, key, rawValue] = field;
    listKey = null;

    if (key === 'tags') {
      const inlineTags = rawValue.match(/^\[(.*)\]$/);
      metadata.tags = inlineTags
        ? inlineTags[1].split(',').map((tag) => unquote(tag)).filter(Boolean)
        : [];
      listKey = inlineTags ? null : 'tags';
      return;
    }

    metadata[key] = unquote(rawValue);
  });

  const fallbackSlug = filePath.split('/').pop().replace(/\.md$/i, '');
  const slug = metadata.slug || fallbackSlug;
  const requiredFields = ['title', 'date', 'description'];
  const missingFields = requiredFields.filter((field) => !metadata[field]);

  if (missingFields.length) {
    throw new Error(`Blog post ${filePath} is missing: ${missingFields.join(', ')}.`);
  }

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Blog post slug "${slug}" must use lowercase words separated by hyphens.`);
  }

  return {
    title: metadata.title,
    date: metadata.date,
    description: metadata.description,
    slug,
    tags: metadata.tags || [],
    body: match[2].trim(),
  };
}

export const blogPosts = Object.entries(postModules)
  .map(([filePath, source]) => parseFrontmatter(source, filePath))
  .sort((left, right) => right.date.localeCompare(left.date));

export const blogPostBySlug = Object.fromEntries(blogPosts.map((post) => [post.slug, post]));
