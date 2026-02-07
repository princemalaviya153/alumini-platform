import Redis from 'ioredis';
import { logger } from './logger';

let redis: Redis;

try {
    redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
        retryStrategy: (times) => {
            if (times > 3) {
                logger.warn('Redis connection failed after 3 retries, continuing without cache');
                return null; // Stop retrying
            }
            const delay = Math.min(times * 50, 2000);
            return delay;
        },
        maxRetriesPerRequest: 3,
        lazyConnect: true, // Don't connect immediately
    });

    redis.on('connect', () => {
        logger.info('Redis client connected');
    });

    redis.on('error', (err) => {
        logger.warn('Redis client error (continuing without cache):', err.message);
    });

    // Try to connect, but don't fail if it doesn't work
    redis.connect().catch((err) => {
        logger.warn('Redis not available, continuing without cache:', err.message);
    });
} catch (error) {
    logger.warn('Redis initialization failed, continuing without cache');
    redis = {} as Redis;
}

export { redis };

// Cache helper functions with fallbacks
export const cacheHelper = {
    async get<T>(key: string): Promise<T | null> {
        try {
            if (!redis.get) return null;
            const data = await redis.get(key);
            return data ? JSON.parse(data) : null;
        } catch {
            return null;
        }
    },

    async set(key: string, value: any, ttlSeconds: number = 300): Promise<void> {
        try {
            if (redis.setex) {
                await redis.setex(key, ttlSeconds, JSON.stringify(value));
            }
        } catch {
            // Silently fail if Redis is not available
        }
    },

    async del(key: string): Promise<void> {
        try {
            if (redis.del) {
                await redis.del(key);
            }
        } catch {
            // Silently fail
        }
    },

    async delPattern(pattern: string): Promise<void> {
        try {
            if (redis.keys && redis.del) {
                const keys = await redis.keys(pattern);
                if (keys.length > 0) {
                    await redis.del(...keys);
                }
            }
        } catch {
            // Silently fail
        }
    },
};
