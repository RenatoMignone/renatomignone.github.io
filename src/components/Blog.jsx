import { isModifiedClick } from '../navigation.js';
function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function Blog({ posts, onSelect }) {
  return (
    <div className="section-space">
      <section aria-labelledby="blog-title">
        <p className="eyebrow">Blog</p>
        <h1 id="blog-title" className="section-title">Technical notes and research writing.</h1>

        {posts.length ? (
          <div className="mt-12 border-b border-borderSubtle">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group grid gap-5 border-t border-borderSubtle py-9 md:grid-cols-[0.35fr_1fr] md:gap-10"
              >
                <p className="font-mono text-sm font-semibold uppercase leading-6 tracking-[0.1em] text-accent">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <div>
                  <a
                    href={`/blog/${post.slug}/`}
                    onClick={(event) => {
                      if (isModifiedClick(event)) return; event.preventDefault();
                      onSelect(post);
                    }}
                    className="block"
                  >
                    <h2 className="text-xl font-semibold leading-snug tracking-tight text-textPrimary transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-textSecondary">{post.description}</p>
                  </a>
                  {post.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                      {post.tags.map((tag) => (
                        <li key={`${post.slug}-${tag}`} className="rounded-md bg-accentSubtle px-2.5 py-1 text-xs text-accent">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-6 border-y border-borderSubtle py-10 md:grid-cols-[0.35fr_1fr]">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">Writing</p>
            <div>
              <p className="max-w-xl text-xl leading-8 text-textSecondary">
                Notes on agentic AI, AI security, safety, autonomous systems, and research.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-6 text-textTertiary">
                No articles have been published yet.
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
