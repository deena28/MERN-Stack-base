import { Request, Response, NextFunction } from "express";
import redis from "../config/redis";

const DEFAULT_TTL = 60; // seconds

export function cacheMiddleware(ttl: number = DEFAULT_TTL) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (req.method !== "GET") {
      next();
      return;
    }

    const cacheKey = `cache:${req.originalUrl}`;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) {
        console.log(`Cache HIT: ${cacheKey}`);
        res.json(JSON.parse(cached));
        return;
      }

      console.log(`Cache MISS: ${cacheKey}`);

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      res.json = (data: unknown) => {
        redis.setex(cacheKey, ttl, JSON.stringify(data));
        return originalJson(data);
      };

      next();
    } catch (err) {
      console.error("Cache error:", err);
      next();
    }
  };
}

export async function invalidateCache(pattern: string): Promise<void> {
  const keys = await redis.keys(pattern);
  if (keys.length > 0) {
    await redis.del(...keys);
    console.log(`Invalidated ${keys.length} cache entries matching: ${pattern}`);
  }
}
