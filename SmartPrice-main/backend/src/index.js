import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import pricesRouter from './routes/prices.js';
import searchRouter from './routes/search.js';
import healthRouter from './routes/health.js';
import authRouter   from './routes/auth.js';
import { requestLogger, errorHandler } from './middleware/validation.js';
import { logger } from './utils/logger.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());
app.use(requestLogger);

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please slow down.' },
});
app.use('/api', limiter);

app.use('/api/prices', pricesRouter);
app.use('/api/search', searchRouter);
app.use('/api/health', healthRouter);
app.use('/api/auth',   authRouter);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`🚀 PriceHawk API running on http://localhost:${PORT}`);
  logger.info(`Environment: ${process.env.NODE_ENV || 'development'}`);
});