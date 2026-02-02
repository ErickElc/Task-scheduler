import { Request, Response, NextFunction } from 'express';

/**
 * Validate auth registration input
 */
export const validateRegister = (req: Request, res: Response, next: NextFunction) => {
    const { email, password, name } = req.body;

    if (!email || typeof email !== 'string') {
        res.status(400).json({
            success: false,
            error: { message: 'Email is required.' },
        });
        return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        res.status(400).json({
            success: false,
            error: { message: 'Invalid email format.' },
        });
        return;
    }

    if (!password || typeof password !== 'string' || password.length < 6) {
        res.status(400).json({
            success: false,
            error: { message: 'Password must be at least 6 characters.' },
        });
        return;
    }

    if (!name || typeof name !== 'string' || name.trim() === '') {
        res.status(400).json({
            success: false,
            error: { message: 'Name is required.' },
        });
        return;
    }

    next();
};

/**
 * Validate auth login input
 */
export const validateLogin = (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || typeof email !== 'string') {
        res.status(400).json({
            success: false,
            error: { message: 'Email is required.' },
        });
        return;
    }

    if (!password || typeof password !== 'string') {
        res.status(400).json({
            success: false,
            error: { message: 'Password is required.' },
        });
        return;
    }

    next();
};
