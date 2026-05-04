import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const skillChipStyles = {
  'Security Engineering': 'border-[#b9dcff] bg-[#eaf4ff] text-[#1f5ea8] dark:border-[#1f5ea8] dark:bg-[#0c2445] dark:text-[#b9dcff]',
  'Threat Detection & Response': 'border-[#ffd8ae] bg-[#fff2e3] text-[#9f5c00] dark:border-[#9f5c00] dark:bg-[#3d2100] dark:text-[#ffd8ae]',
  Cryptography: 'border-[#d8ccff] bg-[#f4f1ff] text-[#5e47a8] dark:border-[#5e47a8] dark:bg-[#231a45] dark:text-[#d8ccff]',
  'AI for Cybersecurity': 'border-[#b8ead7] bg-[#e7f8f1] text-[#1f7a55] dark:border-[#1f7a55] dark:bg-[#082a1d] dark:text-[#b8ead7]',
  Programming: 'border-[#cfd6df] bg-[#eef2f6] text-[#3e556b] dark:border-[#3e556b] dark:bg-[#1a2430] dark:text-[#cfd6df]',
  'Systems & Platforms': 'border-[#c7e6c1] bg-[#edf9ea] text-[#2e7a3f] dark:border-[#2e7a3f] dark:bg-[#0e2a14] dark:text-[#c7e6c1]',
  'Agentic AI Systems': 'border-[#ffc9b5] bg-[#fff0ea] text-[#a03d1a] dark:border-[#a03d1a] dark:bg-[#4a1608] dark:text-[#ffc9b5]',
};

export default function About({ bio, aboutOverview, aboutBanner, skillGroups, links }) {
  const focusedOn = aboutOverview?.focusedOn || [];
  const fallbackJourneyText = Array.isArray(aboutOverview?.journey)
    ? aboutOverview.journey.join('\n\n')
    : '';
  const fullBio = (bio || fallbackJourneyText || '').trim();
  const bioWithDividers = fullBio ? fullBio.split(/\n{2,}/).join('\n\n---\n\n') : '';

  return (
    <div className="space-y-6">
      <section>
        <h1 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">About</h1>

        <div className="mt-3 space-y-3">
          <article className="rounded-lg border border-borderMain bg-bgSurface p-4 transition-all duration-200 hover:border-accent/40 hover:shadow-sm">
            {aboutBanner?.src && (
              <div className="mb-3 overflow-hidden rounded-md border border-borderMain bg-bgElevated">
                <img
                  src={aboutBanner.src}
                  alt={aboutBanner.alt || 'About banner'}
                  width={aboutBanner.width || 1600}
                  height={aboutBanner.height || 900}
                  className="h-[132px] w-full object-cover md:h-[168px]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}

            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => (
                  <p className="mt-3 text-sm leading-relaxed text-textSecondary first:mt-0">{children}</p>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-textPrimary">{children}</strong>
                ),
                ul: ({ children }) => (
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-textSecondary marker:text-textTertiary">
                    {children}
                  </ul>
                ),
                li: ({ children }) => <li>{children}</li>,
                hr: () => <hr className="my-4 border-t border-borderSubtle" />,
              }}
            >
              {bioWithDividers}
            </ReactMarkdown>
          </article>

          {focusedOn.length > 0 && (
            <article className="rounded-lg border-l-2 border-l-accent border-borderMain bg-bgSurface p-4">
              <p className="text-xs uppercase tracking-widest text-accent">Currently Focused On</p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {focusedOn.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-borderMain bg-bgElevated px-2.5 py-0.5 text-sm text-textPrimary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          )}
          {Array.isArray(links) && links.length > 0 && (() => {
            const email = links.find((l) => l.href?.startsWith('mailto:'));
            const linkedin = links.find((l) => l.icon === 'linkedin');
            if (!email && !linkedin) return null;
            return (
              <article className="rounded-lg border border-borderMain bg-gradient-to-br from-[#eaf4ff] to-[#f4fff9] dark:from-bgElevated dark:to-bgSurface p-5">
                <p className="text-sm font-medium text-textPrimary">
                  If something here caught your attention, a project, a research direction, or a shared interest, feel free to reach out. I'm always open to a good conversation.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {email && (
                    <a
                      href={email.href}
                      className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1a5fd4] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M3 7.5 12 13l9-5.5" />
                        <path d="M4.5 6h15A1.5 1.5 0 0 1 21 7.5v9A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-9A1.5 1.5 0 0 1 4.5 6Z" />
                      </svg>
                      Send an email
                    </a>
                  )}
                  {linkedin && (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-borderMain bg-white dark:bg-bgSurface px-4 py-2 text-sm font-medium text-textSecondary transition hover:border-accent hover:text-textPrimary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                        <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55c0-1.03-.77-1.85-1.9-1.85-1.11 0-1.9.82-1.9 1.85 0 1 .77 1.83 1.86 1.83h.02c1.15 0 1.92-.83 1.92-1.83Zm12.84 8.44c0-3.1-1.65-5.1-4.68-5.1-2.15 0-3.11 1.2-3.64 2.03V8.5H8.3c.04 1.2 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.68.89-1.39 1.93-1.39 1.36 0 1.9 1.06 1.9 2.61V20H19v-6.61Z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                </div>
              </article>
            );
          })()}
        </div>
      </section>

      <div className="border-t border-borderSubtle" />

      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">Technical Skills</h2>

        <div className="mt-3 space-y-3">
          {skillGroups.map((group) => {
            const chipStyle = skillChipStyles[group.title] || 'border-borderMain bg-bgElevated text-textSecondary';

            return (
              <article
                key={group.title}
                className="rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
              >
                <h3 className="text-sm font-medium text-textPrimary">{group.title}</h3>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded border px-2 py-0.5 font-mono text-xs ${chipStyle}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
