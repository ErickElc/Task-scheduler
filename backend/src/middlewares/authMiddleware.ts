import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Extend Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
            };
        }
    }
}

/**
 * Required auth middleware - returns 401 if not authenticated
 */
export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            res.status(401).json({
                success: false,
                error: { message: 'Access token is required.' },
            });
            return;
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

        req.user = { id: decoded.userId };
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            error: { message: 'Invalid or expired token.' },
        });
    }
};

/**
 * Optional auth middleware - continues even if not authenticated
 * Attaches user to req if valid token provided
 */
export const optionalAuthMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
            req.user = { id: decoded.userId };
        }

        next();
    } catch (error) {
        // Invalid token - just continue without user
        next();
    }
};
