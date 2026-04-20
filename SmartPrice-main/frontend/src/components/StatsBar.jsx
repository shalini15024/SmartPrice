import { fmt } from '../utils/helpers';

export default function StatsBar({ stats, resultCount }) {
  const items = [
    { label: 'Stores Scanned', value: resultCount },
    { label: 'Lowest Price',   value: fmt(stats.min) },
    { label: 'Average Price',  value: fmt(stats.avg) },
    { label: 'You Could Save', value: fmt(stats.spread), accent: true },
  ];
  return (
    <div className="stats-bar">
      {items.map(({ label, value, accent }) => (
        <div className="stat-item" key={label}>
          <div className={`stat-val ${accent ? 'accent' : ''}`}>{value}</div>
          <div className="stat-label">{label}</div>
        </div>
      ))}
    </div>
  );
}