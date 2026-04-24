import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Experience({ items }) {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">Experience</h1>

        <div className="mt-3 space-y-3">
          {items.map((item) => (
            <article
              key={`${item.role}-${item.org}`}
              className="rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-textPrimary">{item.role}</p>
                    <p className="text-sm text-textSecondary">{item.org}</p>
                    <p className="mt-1 font-mono text-xs text-textSecondary">{item.period}</p>
                    <p className="mt-1 font-mono text-xs text-textSecondary">{item.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded bg-accentSubtle px-2 py-0.5 text-xs capitalize text-accent">
                    {item.typeLabel || item.type}
                  </span>
                </div>
              </div>

              {item.summary && (
                <div className="mt-3">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => (
                        <p className="text-sm leading-relaxed text-textSecondary first:mt-0">
                          {children}
                        </p>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-textPrimary">{children}</strong>
                      ),
                    }}
                  >
                    {item.summary}
                  </ReactMarkdown>
                </div>
              )}

              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-textSecondary marker:text-textTertiary">
                {item.bullets.map((bullet, index) => (
                  <li key={`${item.role}-bullet-${index}`}>
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => <span>{children}</span>,
                        strong: ({ children }) => (
                          <strong className="font-semibold text-textPrimary">{children}</strong>
                        ),
                      }}
                    >
                      {bullet}
                    </ReactMarkdown>
                  </li>
                ))}
              </ul>

              <LinkedMediaStrip items={item.mediaLinks} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
