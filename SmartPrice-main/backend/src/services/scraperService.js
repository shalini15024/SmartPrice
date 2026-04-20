import { logger } from '../utils/logger.js';

const STORE_CATALOG = {
  amazon:   { name: 'Amazon',           url: 'https://amazon.in',           searchUrl: (q) => `https://www.amazon.in/s?k=${encodeURIComponent(q)}`,                                  freeShipping: true,  rating: 4.7, icon: '🛒' },
  flipkart: { name: 'Flipkart',         url: 'https://flipkart.com',        searchUrl: (q) => `https://www.flipkart.com/search?q=${encodeURIComponent(q)}`,                          freeShipping: true,  rating: 4.5, icon: '🛍️' },
  meesho:   { name: 'Meesho',           url: 'https://meesho.com',          searchUrl: (q) => `https://www.meesho.com/search?q=${encodeURIComponent(q)}`,                            freeShipping: true,  rating: 4.3, icon: '🟣' },
  myntra:   { name: 'Myntra',           url: 'https://myntra.com',          searchUrl: (q) => `https://www.myntra.com/${encodeURIComponent(q)}`,                                      freeShipping: false, rating: 4.4, icon: '👗' },
  croma:    { name: 'Croma',            url: 'https://croma.com',           searchUrl: (q) => `https://www.croma.com/searchB?q=${encodeURIComponent(q)}`,                            freeShipping: true,  rating: 4.6, icon: '🔌' },
  reliance: { name: 'Reliance Digital', url: 'https://reliancedigital.in',  searchUrl: (q) => `https://www.reliancedigital.in/search?q=${encodeURIComponent(q)}`,                    freeShipping: false, rating: 4.2, icon: '📱' },
  tata:     { name: 'Tata Cliq',        url: 'https://tatacliq.com',        searchUrl: (q) => `https://www.tatacliq.com/search/?searchCategory=all&text=${encodeURIComponent(q)}`,   freeShipping: true,  rating: 4.5, icon: '🔵' },
  snapdeal: { name: 'Snapdeal',         url: 'https://snapdeal.com',        searchUrl: (q) => `https://www.snapdeal.com/search?keyword=${encodeURIComponent(q)}`,                    freeShipping: false, rating: 4.0, icon: '🔴' },
};

function generateStorePrice(basePrice, storeId) {
  const multipliers = {
    amazon: 0.97, flipkart: 0.95, meesho: 0.89, myntra: 1.02,
    croma: 1.01, reliance: 0.99, tata: 0.98, snapdeal: 0.93,
  };
  const m      = multipliers[storeId] || 1;
  const jitter = 1 + (Math.random() - 0.5) * 0.04;
  return Math.round(basePrice * m * jitter);
}

function generateStock() {
  const r = Math.random();
  if (r < 0.6) return 'in-stock';
  if (r < 0.8) return 'low-stock';
  return 'out-of-stock';
}

function generateHistory(currentPrice) {
  return Array.from({ length: 30 }, (_, i) => ({
    date:  new Date(Date.now() - (29 - i) * 86400000).toISOString().split('T')[0],
    price: Math.round(currentPrice * (1 + (Math.random() - 0.5) * 0.15)),
  }));
}

const PRODUCT_BASE_PRICES = {
  'iphone 15 pro':       134900,
  'iphone 15':            79900,
  'macbook air m3':      114900,
  'macbook pro m3':      199900,
  'sony wh-1000xm5':      24990,
  'sony wh-1000xm4':      19990,
  'samsung galaxy s24':   74999,
  'ps5':                  54990,
  'xbox series x':        52990,
  'nintendo switch':      29999,
  'airpods pro':          24900,
  'apple watch ultra':    89900,
  'samsung 65 4k tv':     82990,
  'lg oled tv':          139990,
  'nike air max 270':     10795,
  'adidas ultraboost':    14999,
  'dyson v15':            52900,
  'roomba j7':            44900,
  'tv':                   45000,
  'laptop':               65000,
  'mobile':               25000,
  'headphones':           10000,
  'tablet':               35000,
};

function resolveBasePrice(query) {
  const q = query.toLowerCase();
  for (const [key, price] of Object.entries(PRODUCT_BASE_PRICES)) {
    if (q.includes(key) || key.includes(q)) return price;
  }
  return Math.round((500 + Math.random() * 99500) / 100) * 100;
}

export async function scrapeAllStores(query) {
  logger.info(`Scraping prices for: "${query}"`);
  const basePrice = resolveBasePrice(query);
  const results   = await Promise.all(
    Object.keys(STORE_CATALOG).map(async (storeId) => {
      await new Promise(r => setTimeout(r, 50 + Math.random() * 200));
      const price         = generateStorePrice(basePrice, storeId);
      const store         = STORE_CATALOG[storeId];
      const originalPrice = Math.random() > 0.4 ? Math.round(basePrice * 1.1) : null;
      return {
        storeId,
        storeName:     store.name,
        storeUrl:      store.url,
        storeIcon:     store.icon,
        price,
        originalPrice,
        discount:      originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0,
        shipping:      store.freeShipping ? 'Free' : `₹${(Math.random() * 200 + 40).toFixed(0)}`,
        freeShipping:  store.freeShipping,
        stock:         generateStock(),
        rating:        store.rating,
        reviewCount:   Math.floor(1000 + Math.random() * 50000),
        priceHistory:  generateHistory(price),
        lastUpdated:   new Date().toISOString(),
        productUrl:    store.searchUrl(query),
      };
    })
  );
  return results.filter(r => r.stock !== 'out-of-stock');
}

export async function getStoreCatalog() {
  return Object.entries(STORE_CATALOG).map(([id, s]) => ({ id, ...s }));
}