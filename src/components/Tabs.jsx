export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <nav aria-label="Main sections">
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-2 rounded-lg border border-borderMain bg-bgSurface p-1">
          {tabs.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <a
                key={tab.key}
                href={tab.href || `?tab=${tab.key}`}
                onClick={(event) => {
                  event.preventDefault();
                  onChange(tab.key);
                }}
                aria-current={active ? 'page' : undefined}
                className={`rounded-md px-3 py-2 text-xs uppercase tracking-wider transition ${
                  active
                    ? 'bg-accent text-white'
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
