import { isModifiedClick } from '../navigation.js';
import { useEffect, useRef } from 'react';

export default function Tabs({ tabs, activeTab, onChange }) {
  const activeLinkRef = useRef(null);

  useEffect(() => {
    activeLinkRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [activeTab]);

  return (
    <nav aria-label="Main sections" className="border-b border-borderSubtle">
      <div className="flex space-x-6 overflow-x-auto">
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <a
              key={tab.key}
              ref={active ? activeLinkRef : undefined}
              href={tab.href}
              onClick={(event) => { if (isModifiedClick(event)) return; event.preventDefault(); onChange(tab.key); }}
              aria-current={active ? 'page' : undefined}
              className={`relative shrink-0 py-4 text-sm transition ${
                active ? 'text-textPrimary' : 'text-textTertiary hover:text-textPrimary'
              }`}
            >
              {tab.label}
              {active && <span className="absolute inset-x-0 bottom-0 h-px bg-accent" />}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
