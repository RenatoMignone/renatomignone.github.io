import { useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'open-source', label: 'Open Source' },
  { key: 'research', label: 'Research' },
  { key: 'coursework', label: 'Coursework' },
  { key: 'ctf', label: 'CTF' },
];

const categoryStyles = {
  'open-source': 'border-[#c9c3ff] bg-[#f0edff] text-[#5542a8] dark:border-[#7467d6] dark:bg-[#1d183c] dark:text-[#d7d2ff]',
  research: 'border-[#b9dcff] bg-[#eaf4ff] text-[#1f5ea8] dark:border-[#1f5ea8] dark:bg-[#0c2445] dark:text-[#b9dcff]',
  coursework: 'border-[#b8ead7] bg-[#e7f8f1] text-[#1f7a55] dark:border-[#1f7a55] dark:bg-[#082a1d] dark:text-[#b8ead7]',
  ctf: 'border-[#ffd8ae] bg-[#fff2e3] text-[#9f5c00] dark:border-[#9f5c00] dark:bg-[#3d2100] dark:text-[#ffd8ae]',
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.5 0-.25-.01-1.07-.01-1.95-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.07A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.35 2.75-1.07 2.75-1.07.54 1.43.2 2.48.1 2.74.64.73 1.03 1.66 1.03 2.79 0 3.96-2.34 4.83-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function ProjectPreviewImage({ project }) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(project.previewImage) && !failed;

  const previewBody = hasImage ? (
    <img
      src={project.previewImage}
      alt={project.previewImageAlt || `${project.name} repository preview`}
      width={project.previewImageWidth || 1200}
      height={project.previewImageHeight || 630}
      className={`h-full w-full ${project.previewImageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="flex h-full w-full flex-col justify-end bg-gradient-to-br from-[#dbe9ff] via-[#d8f2e8] to-[#ffe9cb] dark:from-[#0c2445] dark:via-[#082a1d] dark:to-[#3d2100] p-2.5">
      <p className="font-mono text-[10px] uppercase tracking-widest text-[#3d4b61] dark:text-[#aab8cd]">{project.category}</p>
      <p className="mt-1 line-clamp-1 text-xs font-semibold text-[#1f2b3f] dark:text-[#eef3ff]">{project.name}</p>
    </div>
  );

  const previewBox = (
    <div className={`h-[78px] w-[132px] overflow-hidden rounded-md border border-borderMain md:h-[86px] md:w-[148px] ${project.previewBg || (project.previewImageFit === 'contain' ? 'bg-[#00152b]' : 'bg-bgElevated')}`}>
      {previewBody}
    </div>
  );

  const previewTarget = project.previewHref || project.homepage || project.github;

  if (previewTarget) {
    return (
      <a
        href={previewTarget}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name} preview link`}
        onClick={(event) => event.stopPropagation()}
        className="inline-block transition hover:opacity-90"
      >
        {previewBox}
      </a>
    );
  }

  return previewBox;
}

function getProjectHref(project) {
  return project.routePath || `/projects/${encodeURIComponent(project.key)}/`;
}

export default function ProjectList({ projects, onSelect }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <div className="section-space">
      <section>
        <p className="eyebrow">Work archive</p>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h1 className="section-title mt-0">Investigations, systems, and experiments.</h1>
          <p className="max-w-md text-sm leading-6 text-textSecondary">Selected work across applied cryptography, system security, AI-assisted defense, and secure software engineering.</p>
        </div>

        <div className="mt-10 border-b border-borderSubtle">
          <div className="flex min-w-max gap-6 overflow-x-auto">
            {filters.map((filter) => {
              const selected = filter.key === activeFilter;

              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`border-b pb-3 font-mono text-[10px] uppercase tracking-[0.15em] transition ${
                    selected
                      ? 'border-accent text-textPrimary'
                      : 'border-transparent text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.key}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(project)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSelect(project);
              }
            }}
            className="group flex cursor-pointer flex-col rounded-2xl border border-borderMain bg-bgSurface p-5 transition duration-200 hover:-translate-y-1 hover:border-accent md:min-h-[420px] md:p-7"
          >
            <div className="flex items-center justify-between gap-3">
              <span
                className={`rounded border px-2 py-0.5 text-xs uppercase tracking-wide ${
                  categoryStyles[project.category] || 'border-borderMain bg-bgElevated text-textSecondary'
                }`}
              >
                {project.category}
              </span>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} on GitHub`}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1.5 rounded border border-borderMain px-2 py-1 text-xs text-textSecondary transition hover:border-accent hover:text-textPrimary"
                >
                  <GitHubIcon />
                  Repository
                </a>
              )}
            </div>

            <h3 className="mt-8 text-xl font-semibold tracking-tight text-textPrimary">
              <a
                href={getProjectHref(project)}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onSelect(project);
                }}
                className="transition hover:text-accent focus:outline-none"
              >
                {project.name}
              </a>
            </h3>
            <div className="mt-2">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => (
                    <p className="text-[1.02rem] leading-7 tracking-normal text-textSecondary first:mt-0">{children}</p>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-textPrimary">{children}</strong>
                  ),
                }}
              >
                {project.preview || project.summary}
              </ReactMarkdown>
            </div>

            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.15em] text-textTertiary">
              <a
                href={getProjectHref(project)}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  onSelect(project);
                }}
                className="transition hover:text-textSecondary"
              >
                Open to view full write-up and README details
              </a>
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={`${project.key}-${tag}`}
                  className="rounded border border-borderMain bg-bgElevated px-2 py-0.5 font-mono text-xs text-textSecondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto border-t border-borderSubtle pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-textTertiary">Repository preview</p>
              <div className="mt-2">
                <ProjectPreviewImage project={project} />
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
