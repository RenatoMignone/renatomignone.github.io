import TimelineEntries from './TimelineEntries';

export default function LeadershipCommunity({ items }) {
  return (
    <TimelineEntries
      eyebrow="Leadership & Community"
      title="Technical initiatives, communities, and leadership."
      items={items}
    />
  );
}
