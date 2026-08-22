import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Achievements({ achievements, extracurriculars }) {
  return (
    <div>
      <section>
        <p className="eyebrow">Recognition</p>
        <h2 className="section-title">Hackathons, certifications, awards, and credentials.</h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <article
              key={`${item.title}-${item.date}`}
              className="rounded-2xl border border-borderMain bg-bgSurface p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-3">
                  {(item.logo || item.logoFallback) && (
                    <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-textPrimary">{item.title}</p>
                    <p className="mt-1 text-sm text-textSecondary">{item.subtitle}</p>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-textSecondary">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded bg-accentSubtle px-2 py-0.5 text-xs text-accent">
                    {item.type}
                  </span>
                  <span className="font-mono text-xs text-textSecondary">{item.date}</span>
                </div>
              </div>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm text-accent hover:underline"
                >
                  {item.linkLabel || 'View repository'}
                </a>
              )}

              <LinkedMediaStrip items={item.mediaLinks} />
            </article>
          ))}
        </div>
      </section>

      <div className="my-16 border-t border-borderSubtle" />

      <section>
        <p className="eyebrow">Beyond the lab</p>
        <h2 className="section-title">Leadership & extracurriculars.</h2>

        <div className="mt-3 space-y-3">
          {extracurriculars.map((item) => (
            <article
              key={`${item.title}-${item.period}`}
              className="rounded-2xl border border-borderMain bg-bgSurface p-5 md:p-6"
            >
              <p className="text-sm font-medium text-textPrimary">{item.title}</p>
              <p className="mt-1 font-mono text-xs text-textSecondary">{item.period}</p>
              <p className="mt-2 text-sm leading-relaxed text-textSecondary">{item.details}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
