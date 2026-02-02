import { Request, Response, NextFunction } from 'express';
import { taskRepository } from '../repositories/taskRepository';

/**
 * Middleware to check if the authenticated user owns the task
 * Attaches the task to req.task if found
 */
export const checkTaskOwnership = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        const userId = req.user!.id;

        const task = await taskRepository.findByIdAndUserId(id, userId);

        if (!task) {
            res.status(404).json({
                success: false,
                error: { message: 'Task not found.' },
            });
            return;
        }

        // Attach task to request for use in controller
        (req as any).task = task;
        next();
    } catch (error) {
        console.error('Check task ownership error:', error);
        res.status(500).json({
            success: false,
            error: { message: 'Internal server error.' },
        });
    }
};
