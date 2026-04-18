import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const skillChipStyles = {
  'Security Engineering': 'border-[#b9dcff] bg-[#eaf4ff] text-[#1f5ea8]',
  'Threat Detection & Response': 'border-[#ffd8ae] bg-[#fff2e3] text-[#9f5c00]',
  Cryptography: 'border-[#d8ccff] bg-[#f4f1ff] text-[#5e47a8]',
  'AI for Cybersecurity': 'border-[#b8ead7] bg-[#e7f8f1] text-[#1f7a55]',
  Programming: 'border-[#cfd6df] bg-[#eef2f6] text-[#3e556b]',
  'Systems & Platforms': 'border-[#c7e6c1] bg-[#edf9ea] text-[#2e7a3f]',
  'Agentic AI Systems': 'border-[#ffc9b5] bg-[#fff0ea] text-[#a03d1a]',
};

export default function About({ bio, aboutOverview, aboutBanner, skillGroups }) {
  const focusedOn = aboutOverview?.focusedOn || [];
  const fallbackJourneyText = Array.isArray(aboutOverview?.journey)
    ? aboutOverview.journey.join('\n\n')
    : '';
  const fullBio = (bio || fallbackJourneyText || '').trim();
  const bioWithDividers = fullBio ? fullBio.split(/\n{2,}/).join('\n\n---\n\n') : '';

  return (
    <div className="space-y-6">
      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">About</h2>

        <div className="mt-3 space-y-3">
          <article className="rounded-lg border border-borderMain bg-bgSurface p-4 transition-all duration-200 hover:border-accent/40 hover:shadow-sm">
            {aboutBanner?.src && (
              <div className="mb-3 overflow-hidden rounded-md border border-borderMain bg-bgElevated">
                <img
                  src={aboutBanner.src}
                  alt={aboutBanner.alt || 'About banner'}
                  className="h-[132px] w-full object-cover md:h-[168px]"
                  loading="lazy"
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
