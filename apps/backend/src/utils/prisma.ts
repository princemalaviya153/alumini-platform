import { PrismaClient } from '@prisma/client';
import { logger } from './logger';

let prisma: PrismaClient;

try {
    prisma = new PrismaClient({
        log: [
            { level: 'query', emit: 'event' },
            { level: 'error', emit: 'stdout' },
            { level: 'warn', emit: 'stdout' },
        ],
    });

    // Log queries in development
    if (process.env.NODE_ENV === 'development') {
        (prisma as any).$on('query', (e: any) => {
            logger.debug(`Query: ${e.query}`);
            logger.debug(`Duration: ${e.duration}ms`);
        });
    }
} catch (error) {
    logger.error('Failed to initialize Prisma client:', error);
    // Create a mock client for development without database
    prisma = {} as PrismaClient;
}

export { prisma };
