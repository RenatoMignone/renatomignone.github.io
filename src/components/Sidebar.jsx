import { useState } from 'react';

function SocialIcon({ kind }) {
  if (kind === 'github') {
    return <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.5 0-.25-.01-1.07-.01-1.95-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.07A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.35 2.75-1.07 2.75-1.07.54 1.43.2 2.48.1 2.74.64.73 1.03 1.66 1.03 2.79 0 3.96-2.34 4.83-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23Z" />;
  }
  if (kind === 'linkedin') {
    return <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55c0-1.03-.77-1.85-1.9-1.85-1.11 0-1.9.82-1.9 1.85 0 1 .77 1.83 1.86 1.83h.02c1.15 0 1.92-.83 1.92-1.83Zm12.84 8.44c0-3.1-1.65-5.1-4.68-5.1-2.15 0-3.11 1.2-3.64 2.03V8.5H8.3c.04 1.2 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.68.89-1.39 1.93-1.39 1.36 0 1.9 1.06 1.9 2.61V20H19v-6.61Z" />;
  }
  return <><path d="M3 7.5 12 13l9-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M4.5 6h15A1.5 1.5 0 0 1 21 7.5v9A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-9Z" fill="none" stroke="currentColor" strokeWidth="1.8" /></>;
}

export default function Sidebar({ profile, isDarkMode, onToggleDarkMode }) {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <header className="site-header">
      <a href="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
        <span className="relative h-12 w-12 overflow-hidden rounded-full border border-borderMain bg-bgElevated">
          {profile.avatarUrl && !avatarError ? (
            <img src={profile.avatarUrl} alt="" width="80" height="80" className="h-full w-full object-cover" onError={() => setAvatarError(true)} />
          ) : (
            <span className="grid h-full w-full place-items-center font-mono text-xs text-accent">RM</span>
          )}
        </span>
        <span>
          <span className="block text-sm font-semibold tracking-tight text-textPrimary">{profile.name}</span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-textTertiary">Security research engineer</span>
        </span>
      </a>

      <div className="flex items-center gap-2">
        {profile.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.href.startsWith('mailto:') ? undefined : 'me noopener noreferrer'}
            aria-label={link.label}
            className="header-social-button hidden sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><SocialIcon kind={link.icon} /></svg>
            <span className="hidden lg:inline">{link.label}</span>
          </a>
        ))}
        <button type="button" onClick={onToggleDarkMode} className="icon-button" aria-label="Toggle color theme">
          {isDarkMode ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20.5 14.2A8 8 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" /></svg>
          )}
        </button>
      </div>
    </header>
  );
}
