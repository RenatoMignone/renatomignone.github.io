import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { LinkedMediaStrip, LogoBadge } from './LinkedMedia';

export default function Education({ items }) {
  const [expanded, setExpanded] = useState(() =>
    Object.fromEntries(
      items.map((item) => [item.degree, item.defaultExpanded === true])
    )
  );

  function toggleCourses(degree) {
    setExpanded((current) => ({
      ...current,
      [degree]: !current[degree],
    }));
  }

  return (
    <div>
      <section>
        <p className="eyebrow">Background</p>
        <h1 className="section-title">Security-focused education and applied research.</h1>

        <div className="mt-12 border-b border-borderSubtle">
          {items.map((item) => (
            <article
              key={`${item.degree}-${item.institution}`}
              className="grid gap-6 border-t border-borderSubtle py-9 lg:grid-cols-[0.35fr_1fr] lg:gap-10"
            >
              <aside>
                <p className="font-mono text-sm font-semibold uppercase leading-6 tracking-[0.1em] text-accent md:text-[15px]">
                  {item.period}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-textTertiary">
                  {item.grade}
                </p>
                <p className="mt-4 text-sm font-semibold leading-5 text-textPrimary">{item.institution}</p>
              </aside>

              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                    <div className="min-w-0">
                      <h2 className="text-xl font-semibold leading-snug tracking-tight text-textPrimary">
                        {item.degree}
                      </h2>
                      <p className="mt-1 text-sm leading-5 text-textTertiary">{item.location}</p>
                    </div>
                  </div>

                  {item.levelLabel && (
                    <span className="rounded-md bg-accentSubtle px-2.5 py-1 text-xs font-medium text-accent">
                      {item.levelLabel}
                    </span>
                  )}
                </div>

                {item.description && (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => (
                        <p className="mt-4 text-sm leading-6 text-textSecondary">{children}</p>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-textPrimary">{children}</strong>
                      ),
                    }}
                  >
                    {item.description}
                  </ReactMarkdown>
                )}

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="timeline-list">
                    {item.highlights.map((point, index) => (
                      <li key={`${item.degree}-highlight-${index}`}>
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            p: ({ children }) => <span>{children}</span>,
                            strong: ({ children }) => (
                              <strong className="font-semibold text-textPrimary">{children}</strong>
                            ),
                          }}
                        >
                          {point}
                        </ReactMarkdown>
                      </li>
                    ))}
                  </ul>
                )}

                <LinkedMediaStrip items={item.mediaLinks} />

                {item.courses && item.courses.length > 0 && (
                  <div className="mt-5 border-t border-borderSubtle pt-4">
                    <button
                      type="button"
                      onClick={() => toggleCourses(item.degree)}
                      className="text-xs font-medium text-accent transition hover:text-textPrimary"
                    >
                      {expanded[item.degree] ? 'Hide coursework and grades' : 'Show coursework and grades'}
                    </button>

                    {expanded[item.degree] && (
                      <>
                        <div className="mt-3 hidden overflow-x-auto md:block">
                          <table className="w-full border-collapse text-left text-sm text-textSecondary">
                            <thead>
                              <tr className="border-b border-borderSubtle">
                                <th className="pb-2 font-medium text-textPrimary">Course</th>
                                <th className="pb-2 font-medium text-textPrimary">Code</th>
                                <th className="pb-2 font-medium text-textPrimary">Grade</th>
                              </tr>
                            </thead>
                            <tbody>
                              {item.courses.map((course) => (
                                <tr key={course.code + course.name} className="border-t border-borderSubtle">
                                  <td className="py-2">{course.name}</td>
                                  <td className="py-2 font-mono text-xs">{course.code}</td>
                                  <td className="py-2 font-mono text-xs">{course.grade}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-3 border-b border-borderSubtle md:hidden">
                          {item.courses.map((course) => (
                            <div
                              key={`${course.code}-${course.name}`}
                              className="border-t border-borderSubtle py-3"
                            >
                              <p className="text-sm text-textPrimary">{course.name}</p>
                              <div className="mt-1 flex items-center justify-between">
                                <p className="font-mono text-xs text-textSecondary">{course.code}</p>
                                <p className="font-mono text-xs text-textSecondary">{course.grade}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
