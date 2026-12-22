import TimelineEntries from './TimelineEntries';

export default function Experience({ items }) {
  return (
    <TimelineEntries
      eyebrow="Experience"
      title="AI safety and security research."
      items={items}
    />
  );
}
