import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Achievements({ achievements, extracurriculars }) {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">Achievements</h2>

        <div className="mt-3 space-y-3">
          {achievements.map((item) => (
            <article
              key={`${item.title}-${item.date}`}
              className="rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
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

      <div className="border-t border-borderSubtle" />

      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">
          Leadership & Extracurriculars
        </h2>

        <div className="mt-3 space-y-3">
          {extracurriculars.map((item) => (
            <article
              key={`${item.title}-${item.period}`}
              className="rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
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
