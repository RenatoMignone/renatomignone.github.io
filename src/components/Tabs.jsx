export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <nav aria-label="Main sections" className="border-b border-borderSubtle">
      <div className="flex gap-6 overflow-x-auto">
        {tabs.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <a
              key={tab.key}
              href={tab.href}
              onClick={(event) => { event.preventDefault(); onChange(tab.key); }}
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
