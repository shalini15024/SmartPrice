import { Router } from 'express';
import { cache } from '../services/cacheService.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ status: 'ok', uptime: Math.floor(process.uptime()), timestamp: new Date().toISOString() });
});

router.get('/cache', (req, res) => {
  res.json({ cache: cache.stats() });
});

router.post('/cache/flush', (req, res) => {
  cache.flush();
  res.json({ message: 'Cache flushed successfully' });
});

export default router;