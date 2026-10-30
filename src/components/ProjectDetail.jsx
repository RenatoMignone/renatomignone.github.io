import { isModifiedClick } from '../navigation.js';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { loadProjectMarkdown } from '../data/projects';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.5 0-.25-.01-1.07-.01-1.95-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.37-2.22-.26-4.55-1.15-4.55-5.1 0-1.13.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.74 0 0 .84-.28 2.75 1.07A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.9-1.35 2.75-1.07 2.75-1.07.54 1.43.2 2.48.1 2.74.64.73 1.03 1.66 1.03 2.79 0 3.96-2.34 4.83-4.57 5.09.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function inferImageAlt(src, projectName) {
  if (!src) {
    return `${projectName} project visual`;
  }

  const cleanPath = src.split('#')[0].split('?')[0];
  const fileName = cleanPath.split('/').pop() || '';
  const baseName = fileName.replace(/\.[a-z0-9]+$/i, '');
  const words = decodeURIComponent(baseName)
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return words ? `${projectName} - ${words}` : `${projectName} project visual`;
}

export default function ProjectDetail({ project, onBack, onReady }) {
  const [markdown, setMarkdown] = useState('');
  const [isLoadingMarkdown, setIsLoadingMarkdown] = useState(true);

  useEffect(() => {
    let active = true;

    setIsLoadingMarkdown(true);

    loadProjectMarkdown(project.key, project.github, project.githubBranch)
      .then((resolvedMarkdown) => {
        if (!active) {
          return;
        }

        setMarkdown(resolvedMarkdown);
        setIsLoadingMarkdown(false);
        if (onReady) {
          onReady();
        }
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setMarkdown('# Error\nUnable to load project details right now.');
        setIsLoadingMarkdown(false);
        if (onReady) {
          onReady();
        }
      });

    return () => {
      active = false;
    };
  }, [project.key, project.github, project.githubBranch, onReady]);

  return (
    <article className="space-y-5">
      <a
        href="/projects/"
        onClick={(event) => {
          if (isModifiedClick(event)) return; event.preventDefault();
          onBack();
        }}
        className="flex items-center gap-1 text-xs text-textSecondary transition hover:text-textPrimary"
      >
        <span aria-hidden="true">&larr;</span>
        Back
      </a>

      <header className="rounded-lg border border-borderMain bg-bgSurface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-lg font-semibold text-textPrimary">{project.name}</h1>
            <div className="mt-2">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => (
                    <p className="text-sm leading-relaxed text-textSecondary first:mt-0">{children}</p>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold text-textPrimary">{children}</strong>
                  ),
                }}
              >
                {project.summary}
              </ReactMarkdown>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.homepage && (
              <a
                href={project.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-borderMain bg-bgElevated px-2.5 py-1.5 text-xs font-medium text-textPrimary transition hover:border-accent hover:text-accent"
              >
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm-6.3 7h12.6M10 3c2 2 3 4.5 3 7s-1 5-3 7c-2-2-3-4.5-3-7s1-5 3-7Z" /></svg>
                Live site
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-borderMain px-2.5 py-1.5 text-xs text-textSecondary transition hover:border-accent hover:text-textPrimary"
              >
                <GitHubIcon />
                Repository
              </a>
            )}
          </div>
        </div>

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
      </header>

      <section aria-label="Project at a glance" className="rounded-lg border border-borderMain p-5">
        <dl className="grid gap-5 md:grid-cols-2">
          {[['Problem', project.problem], ['My contribution', project.contribution], ['Result', project.result], ['Scope and limitations', project.limitations]].map(([label, value]) => <div key={label}><dt className="font-semibold text-textPrimary">{label}</dt><dd className="mt-2 text-sm leading-6 text-textSecondary">{value}</dd></div>)}
        </dl>
        <div className="mt-5 flex flex-wrap gap-5">{project.resources?.map(link => <a className="text-link" key={link.href} href={link.href}>{link.label}</a>)}<a className="text-link" href="#technical-documentation">Technical documentation ↓</a></div>
      </section>
      <h2 id="technical-documentation" className="text-xl font-semibold">Technical documentation</h2>
      <div className="project-documentation min-w-0 rounded-lg border border-borderMain bg-bgSurface p-5">
        {isLoadingMarkdown ? (
          <p className="text-sm text-textSecondary">Loading project details...</p>
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              h1: ({ children }) => (
                <h2 className="mt-4 text-xl font-semibold text-textPrimary first:mt-0">{children}</h2>
              ),
              h2: ({ children }) => (
                <h3 className="mt-5 text-lg font-semibold text-textPrimary">{children}</h3>
              ),
              h3: ({ children }) => (
                <h4 className="mt-4 text-sm font-semibold uppercase tracking-wide text-textPrimary">
                  {children}
                </h4>
              ),
              div: ({ node, children, className, align, ...props }) => {
                const isCentered = align === 'center' || node?.properties?.align === 'center' || className?.includes('text-center');
                return (
                  <div
                    className={`${isCentered ? 'text-center' : ''} ${className || ''}`}
                    {...props}
                  >
                    {children}
                  </div>
                );
              },
              p: ({ node, children, className, align, ...props }) => {
                const isCentered = align === 'center' || node?.properties?.align === 'center' || className?.includes('text-center');
                return (
                  <p
                    className={`mt-3 text-sm leading-relaxed text-textSecondary ${isCentered ? 'text-center' : ''} ${className || ''}`}
                    {...props}
                  >
                    {children}
                  </p>
                );
              },
              a: ({ href, children }) => (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  {children}
                </a>
              ),
              img: ({ src, alt, width, height }) => {
                const isBadge =
                  src?.includes('shields.io') ||
                  src?.includes('badge') ||
                  (Number(height) > 0 && Number(height) <= 32);

                if (isBadge) {
                  return (
                    <img
                      src={src}
                      alt={alt || ''}
                      className="inline-block align-middle my-0.5 mx-0.5 max-h-5 w-auto"
                      loading="lazy"
                      decoding="async"
                    />
                  );
                }

                const numericWidth = Number(width);
                const numericHeight = Number(height);

                return (
                  <img
                    src={src}
                    alt={alt || inferImageAlt(src, project.name)}
                    width={Number.isFinite(numericWidth) && numericWidth > 0 ? numericWidth : 1200}
                    height={Number.isFinite(numericHeight) && numericHeight > 0 ? numericHeight : 675}
                    className="mx-auto mt-3 max-h-[360px] w-auto max-w-full rounded-md border border-borderMain bg-bgElevated object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                );
              },
              ul: ({ children }) => (
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-textSecondary marker:text-textTertiary">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="mt-3 list-decimal space-y-1.5 pl-4 text-sm text-textSecondary marker:text-textTertiary">
                  {children}
                </ol>
              ),
              code(props) {
                const { children, className, node, ...rest } = props;
                const match = /language-(\w+)/.exec(className || '');

                if (!match && !className?.includes('language-')) {
                  return (
                    <code
                      className="rounded bg-bgElevated px-1.5 py-0.5 font-mono text-xs text-textPrimary"
                      {...rest}
                    >
                      {children}
                    </code>
                  );
                }

                return (
                  <div className="mt-3 overflow-hidden rounded-lg border border-borderMain">
                    <SyntaxHighlighter
                      {...rest}
                      PreTag="div"
                      children={String(children).replace(/\n$/, '')}
                      language={match ? match[1] : 'text'}
                      style={vscDarkPlus}
                      customStyle={{
                        margin: 0,
                        padding: '12px',
                        fontSize: '0.75rem',
                        background: '#1e1e1e'
                      }}
                    />
                  </div>
                );
              },
              table: ({ children }) => (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm text-textSecondary">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border border-borderMain bg-bgElevated px-2 py-1.5 font-medium text-textPrimary">
                  {children}
                </th>
              ),
              td: ({ children }) => <td className="border border-borderMain px-2 py-1.5">{children}</td>,
              blockquote: ({ children }) => (
                <blockquote className="mt-4 border-l border-borderMain pl-3 text-sm italic text-textSecondary">
                  {children}
                </blockquote>
              ),
            }}
          >
            {markdown}
          </ReactMarkdown>
        )}
      </div>
    </article>
  );
}
