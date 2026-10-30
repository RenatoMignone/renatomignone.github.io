import { isModifiedClick } from '../navigation.js';
import { useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

function formatDate(date) {
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function BlogPost({ post, onBack, onReady }) {
  useEffect(() => {
    onReady?.();
  }, [onReady, post.slug]);

  return (
    <article className="section-space">
      <a
        href="/blog/"
        onClick={(event) => {
          if (isModifiedClick(event)) return; event.preventDefault();
          onBack();
        }}
        className="inline-flex items-center gap-1 text-xs text-textSecondary transition hover:text-textPrimary"
      >
        <span aria-hidden="true">&larr;</span>
        Back to Blog
      </a>

      <header className="mt-8 max-w-3xl border-b border-borderSubtle pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <h1 className="section-title max-w-3xl">{post.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-textSecondary">{post.description}</p>
        {post.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
            {post.tags.map((tag) => (
              <li key={`${post.slug}-${tag}`} className="rounded-md bg-accentSubtle px-2.5 py-1 text-xs text-accent">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="mt-10 max-w-3xl">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h2 className="mt-12 text-2xl font-semibold tracking-tight text-textPrimary first:mt-0">{children}</h2>
            ),
            h2: ({ children }) => (
              <h2 className="mt-12 text-2xl font-semibold tracking-tight text-textPrimary first:mt-0">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="mt-9 text-lg font-semibold tracking-tight text-textPrimary">{children}</h3>
            ),
            h4: ({ children }) => (
              <h4 className="mt-8 text-base font-semibold text-textPrimary">{children}</h4>
            ),
            p: ({ children }) => (
              <p className="mt-5 text-base leading-8 text-textSecondary">{children}</p>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-textPrimary">{children}</strong>
            ),
            a: ({ href, children }) => {
              const isExternal = /^https?:\/\//.test(href || '');
              return (
                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="font-medium text-accent underline decoration-borderMain underline-offset-4 transition hover:decoration-accent"
                >
                  {children}
                </a>
              );
            },
            ul: ({ children }) => (
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-textSecondary marker:text-accent">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="mt-5 list-decimal space-y-2 pl-5 text-base leading-7 text-textSecondary marker:text-accent">
                {children}
              </ol>
            ),
            blockquote: ({ children }) => (
              <blockquote className="mt-6 border-l-2 border-accent pl-5 text-textSecondary">{children}</blockquote>
            ),
            img: ({ src, alt }) => (
              <img
                src={src}
                alt={alt || ''}
                width="1200"
                height="675"
                className="mt-7 h-auto w-full rounded-lg border border-borderMain bg-bgElevated object-contain"
                loading="lazy"
                decoding="async"
              />
            ),
            code(props) {
              const { children, className, node, ...rest } = props;
              const match = /language-(\w+)/.exec(className || '');

              if (!match) {
                return (
                  <code className="rounded bg-bgElevated px-1.5 py-0.5 font-mono text-sm text-textPrimary" {...rest}>
                    {children}
                  </code>
                );
              }

              return (
                <div className="mt-6 overflow-hidden rounded-lg border border-borderMain">
                  <SyntaxHighlighter
                    {...rest}
                    PreTag="div"
                    language={match[1]}
                    style={vscDarkPlus}
                    customStyle={{
                      margin: 0,
                      padding: '1rem',
                      fontSize: '0.8125rem',
                      lineHeight: '1.6',
                      background: '#1e1e1e',
                    }}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              );
            },
          }}
        >
          {post.body}
        </ReactMarkdown>
      </div>
    </article>
  );
}
