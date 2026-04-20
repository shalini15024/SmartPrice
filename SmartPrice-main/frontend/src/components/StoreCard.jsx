import { fmt, stockLabel } from '../utils/helpers';
import StarRating from './StarRating';
import PriceBar from './PriceBar';

export default function StoreCard({ store, min, max, rank }) {
  const isBest = rank === 0;
  const { label: stockText, color: stockColor } = stockLabel(store.stock);
  const saved = store.originalPrice ? store.originalPrice - store.price : 0;

  return (
    <div className={`store-card ${isBest ? 'store-card--best' : ''}`}
         style={{ animationDelay: `${rank * 60}ms` }}>
      {isBest && <div className="best-badge">Best Deal</div>}

      <div className="card-top">
        <div className="store-ident">
          <span className="store-icon">{store.storeIcon}</span>
          <div>
            <div className="store-name">{store.storeName}</div>
            <StarRating rating={store.rating} />
          </div>
        </div>
        <div className="card-price-block">
          {store.originalPrice && <span className="original-price">{fmt(store.originalPrice)}</span>}
          <div className={`price ${isBest ? 'price--best' : ''}`}>{fmt(store.price)}</div>
          {saved > 0 && <div className="saved-amt">Save {fmt(saved)}</div>}
        </div>
      </div>

      <PriceBar price={store.price} min={min} max={max} />

      <div className="card-meta">
        <span className="meta-chip" style={{ color: store.freeShipping ? '#3ddc97' : '#7878a0' }}>
          {store.freeShipping ? '✓ Free Shipping' : `📦 ${store.shipping}`}
        </span>
        <span className="meta-chip" style={{ color: stockColor }}>{stockText}</span>
        <span className="meta-chip">⭐ {store.rating} ({(store.reviewCount / 1000).toFixed(0)}k)</span>
        {store.discount > 0 && <span className="meta-chip discount-chip">-{store.discount}%</span>}
      </div>

      <a href={store.productUrl} target="_blank" rel="noopener noreferrer" className="buy-btn">
        Shop at {store.storeName} →
      </a>
    </div>
  );
}