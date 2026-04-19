import { useState, useRef, useEffect } from 'react';

export default function Tabs({ tabs, activeTab, onChange }) {
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabsRef = useRef(new Map());

  useEffect(() => {
    const activeElement = tabsRef.current.get(activeTab);
    if (activeElement) {
      setIndicatorStyle({
        width: activeElement.offsetWidth,
        transform: `translateX(${activeElement.offsetLeft}px)`,
      });
    }
  }, [activeTab]);

  return (
    <nav aria-label="Main sections">
      <div className="overflow-x-auto pb-1 -mb-1">
        <div className="relative flex min-w-max gap-2 rounded-lg border border-borderMain bg-bgSurface p-1">
          {/* Animated Indicator */}
          <div
            className="absolute bottom-1 left-0 top-1 rounded-md bg-accent transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
            style={indicatorStyle}
            aria-hidden="true"
          />

          {tabs.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <a
                key={tab.key}
                ref={(el) => {
                  if (el) tabsRef.current.set(tab.key, el);
                  else tabsRef.current.delete(tab.key);
                }}
                href={tab.href || `/${tab.key}/`}
                onClick={(event) => {
                  event.preventDefault();
                  onChange(tab.key);
                }}
                aria-current={active ? 'page' : undefined}
                className={`relative z-10 rounded-md px-3 py-2 text-xs uppercase tracking-wider transition-colors duration-200 ${
                  active
                    ? 'text-white'
                    : 'text-textSecondary hover:bg-bgElevated hover:text-textPrimary'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
