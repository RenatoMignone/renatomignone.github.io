import TimelineEntries from './TimelineEntries';

export default function Experience({ items }) {
  return (
    <TimelineEntries
      eyebrow="Experience"
      title="Security engineering and research experience."
      items={items}
    />
  );
}
