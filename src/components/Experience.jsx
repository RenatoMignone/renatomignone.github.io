import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Experience({ items }) {
  return (
    <div className="section-space">
      <section>
        <p className="eyebrow">Experience</p>
        <h1 className="section-title">A timeline of research, engineering, and leadership.</h1>

        <div className="mt-12">
          {items.map((item, index) => (
            <article
              key={`${item.role}-${item.org}`}
              className="grid gap-6 border-t border-borderSubtle py-10 lg:grid-cols-[0.35fr_1fr]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">0{index + 1} · {item.period}</p>
                <p className="mt-2 text-sm text-textTertiary">{item.location}</p>
              </div>
              <div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold tracking-tight text-textPrimary">{item.role}</h2>
                    <p className="mt-1 text-sm text-textSecondary">{item.org}</p>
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
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
