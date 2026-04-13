function ThumbnailBody({ item, index }) {
  if (item.src) {
    return (
      <img
        src={item.src}
        alt={item.alt || `Linked preview ${index + 1}`}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center px-1 text-center font-mono text-[10px] text-textTertiary">
      {item.placeholder || `Add image ${index + 1}`}
    </div>
  );
}

export function LogoBadge({ logo, fallbackLabel = 'Logo' }) {
  const content = logo?.src ? (
    <img
      src={logo.src}
      alt={logo.alt || fallbackLabel}
      className="h-full w-full object-contain p-1"
      loading="lazy"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center px-1 text-center font-mono text-[10px] text-textTertiary">
      {fallbackLabel}
    </div>
  );

  const box = (
    <div className="h-[46px] w-[46px] shrink-0 overflow-hidden rounded-md border border-borderMain bg-bgElevated">
      {content}
    </div>
  );

  if (logo?.href) {
    return (
      <a href={logo.href} target="_blank" rel="noopener noreferrer" aria-label={logo.alt || fallbackLabel}>
        {box}
      </a>
    );
  }

  return box;
}

export function LinkedMediaStrip({ items = [] }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item, index) => {
        const preview = (
          <div className="h-[68px] w-[116px] overflow-hidden rounded-md border border-borderMain bg-bgElevated">
            <ThumbnailBody item={item} index={index} />
          </div>
        );

        if (item.href) {
          return (
            <a
              key={`${item.alt || item.placeholder || 'media'}-${index}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.alt || `Open linked media ${index + 1}`}
              className="transition hover:opacity-90"
            >
              {preview}
            </a>
          );
        }

        return <div key={`${item.alt || item.placeholder || 'media'}-${index}`}>{preview}</div>;
      })}
    </div>
  );
}
