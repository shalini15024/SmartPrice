import { Router } from 'express';

const router = Router();

const TRENDING = [
  'iPhone 15 Pro', 'Sony WH-1000XM5', 'MacBook Air M3',
  'Samsung Galaxy S24', 'PS5', 'Nike Air Max 270',
  'Dyson V15', 'AirPods Pro', 'Samsung 65 4K TV', 'Nintendo Switch',
];

const CATALOG = [
  'iPhone 15 Pro', 'iPhone 15', 'MacBook Air M3', 'MacBook Pro M3',
  'Sony WH-1000XM5', 'Sony WH-1000XM4', 'Samsung Galaxy S24',
  'PS5', 'Xbox Series X', 'Nintendo Switch', 'AirPods Pro',
  'Apple Watch Ultra', 'Samsung 65 4K TV', 'LG OLED TV',
  'Nike Air Max 270', 'Adidas Ultraboost', 'Dyson V15', 'Roomba J7',
];

router.get('/suggestions', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (!q || q.length < 2) return res.json({ suggestions: [] });
  const suggestions = CATALOG.filter(p => p.toLowerCase().includes(q)).slice(0, 8);
  res.json({ suggestions });
});

router.get('/trending', (req, res) => {
  res.json({ trending: TRENDING });
});

export default router;