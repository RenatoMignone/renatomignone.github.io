import { useState } from 'react';

function Icon({ kind }) {
  const common = 'h-3.5 w-3.5';

  if (kind === 'github') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.5 0-.25-.01-1.07-.01-1.95-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.07A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.35 2.75-1.07 2.75-1.07.54 1.43.2 2.48.1 2.74.64.73 1.03 1.66 1.03 2.79 0 3.96-2.34 4.83-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }

  if (kind === 'linkedin') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55c0-1.03-.77-1.85-1.9-1.85-1.11 0-1.9.82-1.9 1.85 0 1 .77 1.83 1.86 1.83h.02c1.15 0 1.92-.83 1.92-1.83Zm12.84 8.44c0-3.1-1.65-5.1-4.68-5.1-2.15 0-3.11 1.2-3.64 2.03V8.5H8.3c.04 1.2 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.68.89-1.39 1.93-1.39 1.36 0 1.9 1.06 1.9 2.61V20H19v-6.61Z" />
      </svg>
    );
  }

  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 7.5 12 13l9-5.5" />
      <path d="M4.5 6h15A1.5 1.5 0 0 1 21 7.5v9A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-9A1.5 1.5 0 0 1 4.5 6Z" />
    </svg>
  );
}

export default function Sidebar({ profile, isDarkMode, onToggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const showAvatar = Boolean(profile.avatarUrl) && !avatarError;

  return (
    <aside className="mb-4 lg:mb-0">
      <div className="rounded-lg border border-borderMain bg-gradient-to-b from-white to-[#eef4ff] dark:from-bgSurface dark:to-bgElevated p-4 lg:sticky lg:top-6 lg:p-5">
        <div className="flex items-center justify-between lg:block">
          <div className="flex items-center gap-3 lg:block">
            <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-[#9ec5ff] via-[#7ee0c2] to-[#ffd58f] dark:from-[#1f5ea8] dark:via-[#1f7a55] dark:to-[#9f5c00] p-0.5 lg:h-16 lg:w-16">
              {showAvatar ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt || `${profile.name} profile photo`}
                  width={profile.avatarWidth || 256}
                  height={profile.avatarHeight || 256}
                  className="h-full w-full rounded-full object-cover"
                  loading="eager"
                  decoding="async"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-accentSubtle text-lg font-semibold text-accent">
                  RM
                </div>
              )}
            </div>
            <div>
              <p className="text-xl font-semibold text-textPrimary lg:text-2xl">{profile.name}</p>
              {Array.isArray(profile.headlineItems) && profile.headlineItems.length > 0 ? (
                <ul className="mt-1 hidden list-disc space-y-1 pl-4 text-sm text-textSecondary lg:block">
                  {profile.headlineItems.map((item, index) => (
                    <li key={`${item.label}-${index}`}>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition hover:text-textPrimary hover:underline"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <>
                          <span>{item.label}</span>
                          {item.orgLabel && item.orgHref && (
                            <>
                              {' '}
                              <a
                                href={item.orgHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent transition hover:underline"
                              >
                                {item.orgLabel}
                              </a>
                            </>
                          )}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 hidden text-sm text-textSecondary lg:block">{profile.headline}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="rounded border border-borderMain p-2 text-textSecondary transition hover:border-accent hover:text-textPrimary lg:absolute lg:top-4 lg:right-4"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((current) => !current)}
              className="rounded border border-borderMain p-2 text-textSecondary transition hover:border-accent hover:text-textPrimary lg:hidden"
              aria-label="Toggle profile links"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`mt-4 space-y-4 ${menuOpen ? 'block' : 'hidden'} lg:block`}>
          {Array.isArray(profile.headlineItems) && profile.headlineItems.length > 0 && (
            <ul className="list-disc space-y-1 pl-4 text-sm text-textSecondary lg:hidden">
              {profile.headlineItems.map((item, index) => (
                <li key={`mobile-${item.label}-${index}`}>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-textPrimary hover:underline"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <>
                      <span>{item.label}</span>
                      {item.orgLabel && item.orgHref && (
                        <>
                          {' '}
                          <a
                            href={item.orgHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent transition hover:underline"
                          >
                            {item.orgLabel}
                          </a>
                        </>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}

          <div>
            {profile.locationHref ? (
              <a
                href={profile.locationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-sm font-medium text-textPrimary transition hover:underline"
              >
                <span aria-hidden="true">@</span>
                <span>{profile.location}</span>
              </a>
            ) : (
              <p className="font-mono text-sm font-medium text-textPrimary">{profile.location}</p>
            )}

            {profile.relocationNote && (
              <p className="mt-1 text-xs text-textSecondary">{profile.relocationNote}</p>
            )}

            <p className="mt-2 text-sm text-textSecondary">{profile.currentRole}</p>
            <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-accentGreen">
              <span className="h-1.5 w-1.5 rounded-full bg-accentGreen" />
              {profile.status}
            </p>
          </div>

          <div className="border-t border-borderSubtle" />

          <nav className="space-y-2">
            {profile.links.map((link) => {
              const isExternalProfile = link.icon === 'github' || link.icon === 'linkedin';

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : `${isExternalProfile ? 'me ' : ''}noopener noreferrer`}
                  className="flex items-center gap-2 text-sm text-textSecondary transition hover:text-textPrimary"
                >
                  <Icon kind={link.icon} />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {profile.contactNote && <p className="pt-1 text-sm text-textPrimary">{profile.contactNote}</p>}

          <p className="pt-1 font-mono text-xs text-textTertiary">{profile.footer}</p>
        </div>
      </div>
    </aside>
  );
}
