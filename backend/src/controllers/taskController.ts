import { Request, Response } from 'express';
import { TaskStatus } from '@prisma/client';
import { taskService } from '../services';
import { isValidStatus } from '../utils';

export const taskController = {
    // GET /api/v1/tasks
    getAll: async (req: Request, res: Response): Promise<void> => {
        try {
            const statusQuery = req.query.status as string | undefined;
            const result = await taskService.getList({
                userId: req.user?.id,
                visibility: req.query.visibility as 'public' | 'private' | 'all' | undefined,
                status: statusQuery && isValidStatus(statusQuery) ? statusQuery as TaskStatus : undefined,
                query: req.query,
            });

            res.json({
                success: true,
                data: { tasks: result.tasks },
                ...(result.pagination && { pagination: result.pagination }),
            });
        } catch (error: any) {
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // GET /api/v1/tasks/:id
    getById: async (req: Request, res: Response): Promise<void> => {
        try {
            const task = await taskService.getById(req.params.id, req.user!.id);

            res.json({
                success: true,
                data: { task },
            });
        } catch (error: any) {
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // POST /api/v1/tasks
    create: async (req: Request, res: Response): Promise<void> => {
        try {
            const task = await taskService.create(req.user!.id, req.body);

            res.status(201).json({
                success: true,
                data: { task },
            });
        } catch (error: any) {
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // PUT /api/v1/tasks/:id
    update: async (req: Request, res: Response): Promise<void> => {
        try {
            const task = await taskService.update(req.params.id, req.body);

            res.json({
                success: true,
                data: { task },
            });
        } catch (error: any) {
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // DELETE /api/v1/tasks/:id
    delete: async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await taskService.delete(req.params.id);

            res.json({
                success: true,
                data: result,
            });
        } catch (error: any) {
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },
};
