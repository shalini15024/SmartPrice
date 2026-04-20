export const fmt = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export const fmtCompact = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export const pricePct = (price, min, max) => {
  if (max === min) return 50;
  return Math.round(((price - min) / (max - min)) * 100);
};

export const verdictColors = {
  'Great Deal':             { bg: '#0f2a1a', border: '#3ddc97', text: '#3ddc97' },
  'Fair Price':             { bg: '#1a1a0f', border: '#f5c842', text: '#f5c842' },
  'Overpriced':             { bg: '#2a0f0f', border: '#ff4d6d', text: '#ff4d6d' },
  'Price Drop':             { bg: '#0f1e2a', border: '#38bdf8', text: '#38bdf8' },
  'Buy Now':                { bg: '#0f2a1a', border: '#3ddc97', text: '#3ddc97' },
  'Wait for Sale':          { bg: '#2a1a0f', border: '#ff6b35', text: '#ff6b35' },
  'Limited Stock':          { bg: '#2a1a0f', border: '#ff6b35', text: '#ff6b35' },
  'Free Shipping Available':{ bg: '#0f1a2a', border: '#60a5fa', text: '#60a5fa' },
  'Best Rated':             { bg: '#1a0f2a', border: '#a78bfa', text: '#a78bfa' },
};

export const stockLabel = (stock) => ({
  'in-stock':     { label: 'In Stock',     color: '#3ddc97' },
  'low-stock':    { label: 'Low Stock',    color: '#ff6b35' },
  'out-of-stock': { label: 'Out of Stock', color: '#ff4d6d' },
}[stock] || { label: stock, color: '#7878a0' });

export function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}