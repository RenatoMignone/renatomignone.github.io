import { isModifiedClick } from '../navigation.js';
import { featuredProjectKeys } from '../data/project-briefs.js';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function Arrow() {
  return <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 10h11M11 6l4 4-4 4" /></svg>;
}

function LinkIcon({ kind }) {
  if (kind === 'github') {
    return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.5 0-.25-.01-1.07-.01-1.95-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.07A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.35 2.75-1.07 2.75-1.07.54 1.43.2 2.48.1 2.74.64.73 1.03 1.66 1.03 2.79 0 3.96-2.34 4.83-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" /></svg>;
  }
  if (kind === 'linkedin') {
    return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55c0-1.03-.77-1.85-1.9-1.85-1.11 0-1.9.82-1.9 1.85 0 1 .77 1.83 1.86 1.83h.02c1.15 0 1.92-.83 1.92-1.83Zm12.84 8.44c0-3.1-1.65-5.1-4.68-5.1-2.15 0-3.11 1.2-3.64 2.03V8.5H8.3c.04 1.2 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.67.12-.91.27-.68.89-1.39 1.93-1.39 1.36 0 1.9 1.06 1.9 2.61V20H19v-6.61Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7.5 12 13l9-5.5" /><path d="M4.5 6h15A1.5 1.5 0 0 1 21 7.5v9A1.5 1.5 0 0 1 19.5 18h-15A1.5 1.5 0 0 1 3 16.5v-9Z" /></svg>;
}

export default function About({ bio, profile, projects, onNavigate, onProjectSelect }) {
  const paragraphs = bio.split(/\n{2,}/);
  const featured = featuredProjectKeys.map(key => projects.find(project => project.key === key)).filter(Boolean);

  return (
    <div>
      <section className="grid items-center gap-10 border-b border-borderSubtle py-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_232px] lg:gap-16">
        <div>
          <p className="eyebrow">Hello, I&apos;m Renato</p>
          <h1 className="hero-title mt-4 max-w-3xl text-4xl font-semibold leading-[1.12] tracking-[-0.045em] md:text-6xl md:leading-[1.12]">
            {profile.focusTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-textSecondary">
            {profile.currentRole}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {profile.links.map((link) => (
              <a key={link.label} href={link.href} target={link.icon === 'email' ? undefined : '_blank'} rel={link.icon === 'email' ? undefined : 'me noopener noreferrer'} className={link.icon === 'email' ? 'primary-button' : 'social-button'}>
                <LinkIcon kind={link.icon} />{` ${link.icon === 'email' ? 'Email me' : link.label}`}
              </a>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] text-textTertiary">{profile.journey}</p>
        </div>

        <div className="hidden w-full lg:block">
          <div className="hero-portrait aspect-square overflow-hidden rounded-[2rem] border border-borderMain p-2">
            <img src={profile.avatarUrl} alt={profile.avatarAlt} width={profile.avatarWidth} height={profile.avatarHeight} fetchPriority="high" decoding="async" className="h-full w-full rounded-[1.55rem] object-cover" />
          </div>
        </div>
      </section>

      <section className="section-space grid gap-10 lg:grid-cols-[0.55fr_1.45fr]">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 className="gradient-heading mt-4 text-2xl font-semibold tracking-tight">My path into AI safety and security.</h2>
        </div>
        <div className="prose-intro">
          {paragraphs.map((paragraph) => (
            <ReactMarkdown key={paragraph} remarkPlugins={[remarkGfm]} components={{ a: ({ href, children }) => <a className="text-link" href={href}>{children}</a>, p: ({ children }) => <p>{children}</p>, strong: ({ children }) => <strong>{children}</strong> }}>
              {paragraph}
            </ReactMarkdown>
          ))}
          <div className="flex flex-wrap gap-3 pb-5 text-sm">
            <a className="text-link" href="/projects/Linux-eBPF-Verifier-Bypass-Research/">Systems security</a>
            <a className="text-link" href="/projects/AI-Driven-Threat-Detection-Research/">Threat detection</a>
            <a className="text-link" href="/projects/WebApp_Project/">Application security</a>
            <a className="text-link" href="/projects/VitaeContext/">Agent tooling</a>
          </div>
          <div className="flex flex-wrap gap-5 pt-1">
            <a href="/experience/" onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onNavigate('experience'); }} className="text-link">View experience <Arrow /></a>
            <a href="/leadership-community/" onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onNavigate('leadership'); }} className="text-link">Leadership & Community <Arrow /></a>
            <a href="/profile/" className="text-link">Read my full background <Arrow /></a>
            <a href="/education/" onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onNavigate('education'); }} className="text-link">View education <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="section-space border-t border-borderSubtle">
        <div className="section-heading">
          <div><p className="eyebrow">Selected projects</p><h2 className="section-title">Selected projects across agent systems and security research.</h2></div>
          <a href="/projects/" onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onNavigate('projects'); }} className="text-link">See all projects <Arrow /></a>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {featured.map((project) => (
            <article key={project.key} className="project-card group overflow-hidden rounded-2xl border border-borderMain transition hover:-translate-y-1 hover:border-accent">
              <a href={project.routePath || `/projects/${encodeURIComponent(project.key)}/`} onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onProjectSelect(project); }} className="block w-full text-left">
                <div className={`aspect-[2/1] overflow-hidden border-b border-borderSubtle ${project.previewBg || (project.previewImageFit === 'contain' ? 'bg-[#00152b]' : 'bg-bgElevated')}`}>
                  {project.previewImage ? <img src={project.previewImage} alt={project.previewImageAlt} className={`h-full w-full ${project.previewImageFit === 'contain' ? 'object-contain' : 'object-cover'}`} /> : <div className="project-fallback h-full"><span>{project.category}</span></div>}
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{project.category}</p>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-textPrimary">{project.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-textSecondary">{project.summary?.replace(/\*\*/g, '')}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <aside className="mb-12 rounded-2xl border border-borderMain p-6">
        <p className="eyebrow">Technical writing · In development</p>
        <h2 className="mt-3 text-xl font-semibold"><a className="text-link" href="/projects/From-LLMs-to-Secure-Agents/">From LLMs to Secure Agents <Arrow /></a></h2>
        <p className="mt-3 text-textSecondary">A source-grounded guide to understanding agent systems, then examining their threats, controls and evaluation.</p>
      </aside>
      <section className="contact-panel mb-16 grid gap-8 rounded-3xl px-6 py-10 text-white shadow-lg md:px-10 md:py-12 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60">Get in touch</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Let’s talk about AI safety and security.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 opacity-75">I’m happy to exchange ideas about agent behavior, tool access and evaluation.</p>
        </div>
        <a href="mailto:renato.mignone@gmail.com" className="inline-flex w-fit items-center gap-2 rounded-full bg-bgBase px-5 py-3 text-sm font-medium text-textPrimary transition hover:bg-accent hover:text-white">
          Send me an email <Arrow />
        </a>
      </section>
    </div>
  );
}
