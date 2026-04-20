import { Router } from 'express';
import { scrapeAllStores, getStoreCatalog } from '../services/scraperService.js';
import { analyzePrice, compareProducts } from '../services/aiService.js';
import { cache } from '../services/cacheService.js';
import { validateQuery, validateBody, priceQuerySchema, compareSchema } from '../middleware/validation.js';
import { logger } from '../utils/logger.js';

const router = Router();

router.get('/', validateQuery(priceQuerySchema), async (req, res, next) => {
  try {
    const { q } = req.validatedQuery;
    const cacheKey = `prices:${q.toLowerCase()}`;
    const cached = cache.getPrices(cacheKey);
    if (cached) {
      logger.debug(`Cache HIT for prices: "${q}"`);
      return res.json({ ...cached, fromCache: true });
    }
    const stores = await scrapeAllStores(q);
    const prices = stores.map(s => s.price);
    const payload = {
      query: q,
      results: stores,
      stats: {
        min: Math.min(...prices),
        max: Math.max(...prices),
        avg: parseFloat((prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2)),
        spread: parseFloat((Math.max(...prices) - Math.min(...prices)).toFixed(2)),
        count: stores.length,
      },
      fromCache: false,
      fetchedAt: new Date().toISOString(),
    };
    cache.setPrices(cacheKey, payload);
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

router.get('/analysis', validateQuery(priceQuerySchema), async (req, res, next) => {
  try {
    const { q } = req.validatedQuery;
    const cacheKey = `analysis:${q.toLowerCase()}`;
    const cached = cache.getAnalysis(cacheKey);
    if (cached) return res.json({ ...cached, fromCache: true });
    const stores = await scrapeAllStores(q);
    const analysis = await analyzePrice(q, stores);
    const payload = { query: q, analysis, fromCache: false, generatedAt: new Date().toISOString() };
    cache.setAnalysis(cacheKey, payload);
    res.json(payload);
  } catch (err) {
    next(err);
  }
});

router.post('/compare', validateBody(compareSchema), async (req, res, next) => {
  try {
    const { products } = req.validatedBody;
    const comparison = await compareProducts(products);
    res.json({ comparison, generatedAt: new Date().toISOString() });
  } catch (err) {
    next(err);
  }
});

router.get('/stores', async (req, res, next) => {
  try {
    const stores = await getStoreCatalog();
    res.json({ stores });
  } catch (err) {
    next(err);
  }
});

export default router;