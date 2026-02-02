import { Request, Response } from 'express';
import { authService } from '../services';

export const authController = {
    // POST /api/v1/auth/register
    register: async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await authService.register(req.body);

            res.status(201).json({
                success: true,
                data: result,
            });
        } catch (error: any) {
            console.error('Register error:', error);
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // POST /api/v1/auth/login
    login: async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await authService.login(req.body);

            res.json({
                success: true,
                data: result,
            });
        } catch (error: any) {
            console.error('Login error:', error);
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },

    // GET /api/v1/auth/me
    me: async (req: Request, res: Response): Promise<void> => {
        try {
            const user = await authService.getUserById(req.user!.id);

            res.json({
                success: true,
                data: { user },
            });
        } catch (error: any) {
            console.error('Get me error:', error);
            res.status(error.status || 500).json({
                success: false,
                error: { message: error.message || 'Internal server error.' },
            });
        }
    },
};
