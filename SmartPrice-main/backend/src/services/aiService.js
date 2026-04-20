import { logger } from '../utils/logger.js';

const fmt = (price) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

export async function analyzePrice(query, priceData) {
  logger.info(`Simulated AI analysis for: "${query}"`);

  const sorted   = [...priceData].sort((a, b) => a.price - b.price);
  const prices   = priceData.map(p => p.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
  const spread   = maxPrice - minPrice;
  const best     = sorted[0];
  const runnerUp = sorted[1];

  const spreadPct          = (spread / avgPrice) * 100;
  const waitRecommendation = spreadPct < 5;

  let verdict, priceAlert, tags;

  if (spreadPct > 15) {
    verdict    = `Great time to buy — ${best.storeName} has the lowest price at ${fmt(best.price)}, saving you ${fmt(maxPrice - minPrice)} vs the highest price.`;
    priceAlert = `Prices vary significantly (${spreadPct.toFixed(0)}% spread) — definitely shop around before buying.`;
    tags       = ['Great Deal', 'Buy Now', 'Free Shipping Available'];
  } else if (spreadPct > 8) {
    verdict    = `Fair pricing across stores — ${best.storeName} offers the best value at ${fmt(best.price)}.`;
    priceAlert = `Prices are moderately varied. The average price is ${fmt(avgPrice)}.`;
    tags       = ['Fair Price', 'Buy Now'];
  } else {
    verdict    = `Prices are similar across all stores — consider waiting for a sale or buying from the most trusted retailer.`;
    priceAlert = `Very little price variation (${spreadPct.toFixed(0)}% spread) — prices may drop soon.`;
    tags       = ['Fair Price', 'Wait for Sale'];
  }

  if (best.freeShipping)                         tags.push('Free Shipping Available');
  if (best.rating >= 4.8)                        tags.push('Best Rated');
  if (sorted.some(s => s.stock === 'low-stock')) tags.push('Limited Stock');

  tags = [...new Set(tags)].slice(0, 4);

  await new Promise(r => setTimeout(r, 300));

  return {
    verdict,
    bestDeal: {
      store:  best.storeName,
      reason: `Lowest price at ${fmt(best.price)} with ${best.freeShipping ? 'free shipping' : best.shipping + ' shipping'} and ${best.stock.replace('-', ' ')}.`,
    },
    runnerUp: runnerUp ? {
      store:  runnerUp.storeName,
      reason: `Second best at ${fmt(runnerUp.price)}, only ${fmt(runnerUp.price - best.price)} more than the best deal.`,
    } : null,
    tags,
    priceAlert,
    waitRecommendation,
    confidence: spreadPct > 10 ? 'high' : 'medium',
  };
}

export async function compareProducts(products) {
  logger.info(`Simulated compare for ${products.length} products`);
  const sorted = [...products].sort((a, b) => a.bestPrice - b.bestPrice);
  const fmt2   = (p) => new Intl.NumberFormat('en-IN', { style:'currency', currency:'INR', maximumFractionDigits:0 }).format(p);
  return {
    winner:       sorted[0].name,
    winnerReason: `${sorted[0].name} offers the best price at ${fmt2(sorted[0].bestPrice)} from ${sorted[0].bestStore}.`,
    summary:      `Comparing ${products.length} products, ${sorted[0].name} comes out ahead on price.`,
  };
}