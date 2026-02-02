import { Request, Response, NextFunction } from 'express';
import { isValidStatus, isValidVisibility } from '../utils';

/**
 * Validate task creation input
 */
export const validateCreateTask = (req: Request, res: Response, next: NextFunction) => {
    const { title, status, visibility } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
        res.status(400).json({
            success: false,
            error: { message: 'Title is required.' },
        });
        return;
    }

    if (status && !isValidStatus(status)) {
        res.status(400).json({
            success: false,
            error: { message: 'Invalid status. Must be PENDING, IN_PROGRESS, or COMPLETED.' },
        });
        return;
    }

    if (visibility && !isValidVisibility(visibility)) {
        res.status(400).json({
            success: false,
            error: { message: 'Invalid visibility. Must be PRIVATE or PUBLIC.' },
        });
        return;
    }

    next();
};

/**
 * Validate task update input
 */
export const validateUpdateTask = (req: Request, res: Response, next: NextFunction) => {
    const { status, visibility } = req.body;

    if (status && !isValidStatus(status)) {
        res.status(400).json({
            success: false,
            error: { message: 'Invalid status. Must be PENDING, IN_PROGRESS, or COMPLETED.' },
        });
        return;
    }

    if (visibility && !isValidVisibility(visibility)) {
        res.status(400).json({
            success: false,
            error: { message: 'Invalid visibility. Must be PRIVATE or PUBLIC.' },
        });
        return;
    }

    next();
};
