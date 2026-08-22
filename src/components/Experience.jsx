import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Experience({ items }) {
  return (
    <div className="section-space">
      <section>
        <p className="eyebrow">Experience</p>
        <h1 className="section-title">Security engineering and research experience.</h1>

        <div className="mt-12 space-y-5">
          {items.map((item, index) => (
            <article
              key={`${item.role}-${item.org}`}
              className="experience-card group"
            >
              <div className="flex min-w-0 items-start gap-4">
                <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Experience {String(index + 1).padStart(2, '0')}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold leading-snug tracking-tight text-textPrimary transition-colors group-hover:text-accent md:text-2xl">
                    {item.role}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-textSecondary">
                    {item.org}
                    {item.employmentType && (
                      <>
                        <span className="mx-1.5 text-textTertiary">·</span>
                        {item.employmentType}
                      </>
                    )}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="experience-date">{item.period}</span>
                    {item.duration && <span className="experience-duration">{item.duration}</span>}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-textTertiary">{item.location}</p>
                </div>
              </div>

              <ul className="experience-list">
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
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
