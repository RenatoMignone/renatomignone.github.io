function buildMediaAlt(item, index) {
  if (item.alt && item.alt.trim()) {
    return item.alt;
  }

  if (item.placeholder && item.placeholder.trim()) {
    return item.placeholder;
  }

  return `Linked media preview ${index + 1}`;
}

function ThumbnailBody({ item, index }) {
  if (item.src) {
    return (
      <img
        src={item.src}
        alt={buildMediaAlt(item, index)}
        width={item.width || 116}
        height={item.height || 68}
        className={`h-full w-full ${item.fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        loading="lazy"
        decoding="async"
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
    <>
      <img
        src={logo.src}
        alt={logo.alt || fallbackLabel}
        width={logo.width || 46}
        height={logo.height || 46}
        className={`h-full w-full object-contain p-1 ${logo.darkSrc ? 'dark:hidden' : ''}`}
        loading="lazy"
        decoding="async"
      />
      {logo.darkSrc && (
        <img
          src={logo.darkSrc}
          alt={logo.alt || fallbackLabel}
          width={logo.width || 46}
          height={logo.height || 46}
          className="hidden h-full w-full object-contain p-1 dark:block"
          loading="lazy"
          decoding="async"
        />
      )}
    </>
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
          <div
            className={`h-[68px] w-[116px] overflow-hidden rounded-md border border-borderMain ${
              item.surface === 'light'
                ? 'bg-white'
                : item.fit === 'contain'
                  ? 'bg-[#00152b]'
                  : 'bg-bgElevated'
            }`}
          >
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
