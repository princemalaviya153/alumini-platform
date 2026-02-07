import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { logger } from '../utils/logger';

const router = Router();
// Database migration complete - using real PostgreSQL database
const MOCK_MODE = false; // Set to true to use in-memory storage

// In-memory storage for mock mode
const mockUsers = new Map();

// Validation schemas
const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(['ALUMNI', 'EMPLOYER']),
    fullName: z.string().min(2),
    batchYear: z.string().optional(),
    department: z.string().optional(),
    companyName: z.string().optional(),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

// Register
router.post('/register', async (req, res) => {
    try {
        const data = registerSchema.parse(req.body);

        if (MOCK_MODE) {
            // Mock mode - store in memory
            if (mockUsers.has(data.email)) {
                return res.status(409).json({
                    success: false,
                    error: {
                        code: 'EMAIL_EXISTS',
                        message: 'Email already registered',
                    },
                });
            }

            const passwordHash = await bcrypt.hash(data.password, 12);
            const userId = `user_${Date.now()}`;

            mockUsers.set(data.email, {
                id: userId,
                email: data.email,
                passwordHash,
                role: data.role,
                fullName: data.fullName,
                isVerified: true,
            });

            logger.info(`[MOCK] User registered: ${data.email}`);

            return res.status(201).json({
                success: true,
                message: 'Registration successful! You can now login.',
                data: {
                    userId,
                    email: data.email,
                },
            });
        }

        // Real database mode (requires Prisma)
        const { prisma } = await import('../utils/prisma');

        const existingUser = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                error: {
                    code: 'EMAIL_EXISTS',
                    message: 'Email already registered',
                },
            });
        }

        const passwordHash = await bcrypt.hash(data.password, 12);

        const user = await prisma.user.create({
            data: {
                email: data.email,
                passwordHash,
                role: data.role,
            },
        });

        if (data.role === 'ALUMNI') {
            await prisma.alumni.create({
                data: {
                    userId: user.id,
                    fullName: data.fullName,
                    batchYear: data.batchYear || '',
                    department: data.department || '',
                },
            });
        } else if (data.role === 'EMPLOYER') {
            await prisma.employer.create({
                data: {
                    userId: user.id,
                    companyName: data.companyName || '',
                    contactPerson: data.fullName,
                    contactEmail: data.email,
                    industry: '',
                },
            });
        }

        logger.info(`User registered: ${user.email}`);

        res.status(201).json({
            success: true,
            message: 'Registration successful. Please verify your email.',
            data: {
                userId: user.id,
                email: user.email,
            },
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            logger.error('Validation error:', error.errors);
            return res.status(400).json({
                success: false,
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Invalid input',
                    details: error.errors,
                },
            });
        }

        logger.error('Registration error:', error);
        logger.error('Error stack:', (error as Error).stack);
        logger.error('Error message:', (error as Error).message);
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_ERROR',
                message: 'Registration failed',
            },
        });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const data = loginSchema.parse(req.body);

        if (MOCK_MODE) {
            // Mock mode - check in-memory storage
            const user = mockUsers.get(data.email);

            if (!user) {
                return res.status(401).json({
                    success: false,
                    error: {
                        code: 'INVALID_CREDENTIALS',
                        message: 'Invalid email or password',
                    },
                });
            }

            const isValidPassword = await bcrypt.compare(data.password, user.passwordHash);

            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    error: {
                        code: 'INVALID_CREDENTIALS',
                        message: 'Invalid email or password',
                    },
                });
            }

            // Generate tokens
            const accessToken = jwt.sign(
                { userId: user.id },
                process.env.JWT_SECRET as string,
                { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
            );

            const refreshToken = jwt.sign(
                { userId: user.id },
                process.env.JWT_REFRESH_SECRET as string,
                { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
            );

            logger.info(`[MOCK] User logged in: ${user.email}`);

            return res.json({
                success: true,
                data: {
                    accessToken,
                    refreshToken,
                    user: {
                        id: user.id,
                        email: user.email,
                        role: user.role,
                        isVerified: user.isVerified,
                    },
                },
            });
        }

        // Real database mode
        const { prisma } = await import('../utils/prisma');

        const user = await prisma.user.findUnique({
            where: { email: data.email },
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                error: {
                    code: 'INVALID_CREDENTIALS',
                    message: 'Invalid email or password',
                },
            });
        }

        const isValidPassword = await bcrypt.compare(data.password, user.passwordHash);

        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                error: {
                    code: 'INVALID_CREDENTIALS',
                    message: 'Invalid email or password',
                },
            });
        }

        const accessToken = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
        );

        const refreshToken = jwt.sign(
            { userId: user.id },
            process.env.JWT_REFRESH_SECRET as string,
            { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d' }
        );

        await prisma.user.update({
            where: { id: user.id },
            data: { lastLogin: new Date() },
        });

        logger.info(`User logged in: ${user.email}`);

        res.json({
            success: true,
            data: {
                accessToken,
                refreshToken,
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    isVerified: user.isVerified,
                },
            },
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'VALIDATION_ERROR',
                    message: 'Invalid input',
                    details: error.errors,
                },
            });
        }

        logger.error('Login error:', error);
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_ERROR',
                message: 'Login failed',
            },
        });
    }
});

// Refresh token
router.post('/refresh-token', async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                error: {
                    code: 'NO_TOKEN',
                    message: 'Refresh token required',
                },
            });
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET!
        ) as { userId: string };

        const accessToken = jwt.sign(
            { userId: decoded.userId },
            process.env.JWT_SECRET as string,
            { expiresIn: process.env.JWT_EXPIRES_IN || '15m' }
        );

        res.json({
            success: true,
            data: { accessToken },
        });
    } catch (error) {
        res.status(401).json({
            success: false,
            error: {
                code: 'INVALID_TOKEN',
                message: 'Invalid or expired refresh token',
            },
        });
    }
});

export default router;
