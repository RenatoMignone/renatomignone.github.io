import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Experience({ items }) {
  return (
    <div className="section-space">
      <section>
        <p className="eyebrow">Experience</p>
        <h1 className="section-title">Security engineering and research experience.</h1>

        <div className="mt-12 border-b border-borderSubtle">
          {items.map((item) => (
            <article
              key={`${item.role}-${item.org}`}
              className="group grid gap-6 border-t border-borderSubtle py-9 lg:grid-cols-[0.35fr_1fr] lg:gap-10"
            >
              <aside>
                <p className="font-mono text-sm font-semibold uppercase leading-6 tracking-[0.1em] text-accent md:text-[15px]">
                  {item.period}
                </p>
                {item.duration && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-textTertiary">
                    {item.duration}
                  </p>
                )}
                <p className="mt-4 text-sm font-semibold leading-5 text-textPrimary">{item.org}</p>
              </aside>

              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                    <div className="min-w-0">
                      <h2 className="text-xl font-semibold leading-snug tracking-tight text-textPrimary transition-colors group-hover:text-accent">
                        {item.role}
                      </h2>
                      <p className="mt-1 text-sm leading-5 text-textTertiary">
                        {item.employmentType && (
                          <>
                            {item.employmentType}
                            <span className="mx-1.5">·</span>
                          </>
                        )}
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-md bg-accentSubtle px-2.5 py-1 text-xs font-medium capitalize text-accent">
                    {item.typeLabel || item.employmentType || item.type}
                  </span>
                </div>

                <ul className="timeline-list">
                  {item.bullets.map((bullet, bulletIndex) => (
                    <li key={`${item.role}-bullet-${bulletIndex}`}>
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
