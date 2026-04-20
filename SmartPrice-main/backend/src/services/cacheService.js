import NodeCache from "node-cache";

/*
  Short cache → prices
  Long cache → AI analysis
*/

const shortCache = new NodeCache({
  stdTTL: parseInt(process.env.CACHE_TTL_SHORT) || 300,
});

const longCache = new NodeCache({
  stdTTL: parseInt(process.env.CACHE_TTL_LONG) || 3600,
});

export const cache = {

  /* ---------- PRICE CACHE ---------- */

  getPrices: (key) => {
    return shortCache.get(key);
  },

  setPrices: (key, value) => {
    return shortCache.set(key, value);
  },

  /* ---------- AI ANALYSIS CACHE ---------- */

  getAnalysis: (key) => {
    return longCache.get(key);
  },

  setAnalysis: (key, value) => {
    return longCache.set(key, value);
  },

  /* ---------- CACHE STATS ---------- */

  stats: () => ({
    short: {
      keys: shortCache.keys().length,
      hits: shortCache.getStats().hits,
      misses: shortCache.getStats().misses,
    },
    long: {
      keys: longCache.keys().length,
      hits: longCache.getStats().hits,
      misses: longCache.getStats().misses,
    },
  }),

  /* ---------- CLEAR CACHE ---------- */

  flush: () => {
    shortCache.flushAll();
    longCache.flushAll();
  },

};