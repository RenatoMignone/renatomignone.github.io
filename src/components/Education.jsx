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
    <div className="space-y-6">
      <section>
        <h2 className="border-l-2 border-accent pl-2.5 text-sm font-semibold uppercase tracking-widest text-textSecondary">Education</h2>

        <div className="mt-3 space-y-3">
          {items.map((item) => (
            <article
              key={`${item.degree}-${item.institution}`}
              className="rounded-lg border border-borderMain bg-bgSurface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-3">
                  <LogoBadge logo={item.logo} fallbackLabel={item.logoFallback || 'Logo'} />

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-textPrimary">{item.degree}</p>
                    <p className="text-sm text-textSecondary">
                      {item.institution} - {item.location}
                    </p>
                    <p className="mt-1 font-mono text-xs text-textSecondary">{item.period}</p>
                  </div>
                </div>

                <p className="font-mono text-xs text-textPrimary">{item.grade}</p>
              </div>

              {item.note && (
                <div className="mt-2">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => <p className="text-sm text-textSecondary first:mt-0">{children}</p>,
                      strong: ({ children }) => (
                        <strong className="font-semibold text-textPrimary">{children}</strong>
                      ),
                    }}
                  >
                    {item.note}
                  </ReactMarkdown>
                </div>
              )}

              {item.description && (
                <div className="mt-3">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => (
                        <p className="text-sm leading-relaxed text-textSecondary first:mt-0">
                          {children}
                        </p>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-textPrimary">{children}</strong>
                      ),
                    }}
                  >
                    {item.description}
                  </ReactMarkdown>
                </div>
              )}

              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-textSecondary marker:text-textTertiary">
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

              {item.courses && item.courses.length > 0 && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => toggleCourses(item.degree)}
                    className="text-xs text-textSecondary transition hover:text-textPrimary"
                  >
                    {expanded[item.degree] ? 'Hide' : 'Show all courses'}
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

                      <div className="mt-3 space-y-2 md:hidden">
                        {item.courses.map((course) => (
                          <div
                            key={`${course.code}-${course.name}`}
                            className="rounded border border-borderMain bg-bgElevated p-3"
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

              <LinkedMediaStrip items={item.mediaLinks} />

              {item.thesis && (
                <div className="mt-4 border-l border-borderSubtle pl-4">
                  <p className="text-sm italic text-textPrimary">{item.thesis.title}</p>
                  <div className="mt-2">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => (
                          <p className="text-sm leading-relaxed text-textSecondary first:mt-0">
                            {children}
                          </p>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-semibold text-textPrimary">{children}</strong>
                        ),
                      }}
                    >
                      {item.thesis.summary}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
