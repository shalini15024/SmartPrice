import { z } from 'zod';
import { logger } from '../utils/logger.js';

export const priceQuerySchema = z.object({
  q: z.string().min(2).max(200).trim(),
  category: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(20).optional().default(10),
});

export const compareSchema = z.object({
  products: z.array(z.object({
    name: z.string().min(2).max(200),
    bestPrice: z.number().positive(),
    bestStore: z.string(),
  })).min(2).max(5),
});

export function validateQuery(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      return res.status(400).json({ error: 'Invalid request parameters', details: result.error.flatten().fieldErrors });
    }
    req.validatedQuery = result.data;
    next();
  };
}

export function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: 'Invalid request body', details: result.error.flatten().fieldErrors });
    }
    req.validatedBody = result.data;
    next();
  };
}

export function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    logger.info(`${req.method} ${req.path} → ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
}

export function errorHandler(err, req, res, next) {
  logger.error(err.message, { stack: err.stack });
  const status = err.status || 500;
  res.status(status).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  });
}