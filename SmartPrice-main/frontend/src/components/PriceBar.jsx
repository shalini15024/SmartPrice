import { fmt, pricePct } from '../utils/helpers';

export default function PriceBar({ price, min, max }) {
  const pct = pricePct(price, min, max);
  const color = pct < 33 ? '#3ddc97' : pct < 66 ? '#f5c842' : '#ff4d6d';
  return (
    <div className="price-bar-wrap">
      <span className="pb-label">{fmt(min)}</span>
      <div className="pb-track">
        <div className="pb-fill" style={{ width: `${pct}%`, background: color }} />
        <div className="pb-thumb" style={{ left: `${pct}%`, background: color }} />
      </div>
      <span className="pb-label">{fmt(max)}</span>
    </div>
  );
}