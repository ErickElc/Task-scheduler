/**
 * Task Types
 */

export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export type TaskVisibility = 'PRIVATE' | 'PUBLIC';

export interface Task {
    id: string;
    title: string;
    description: string | null;
    status: TaskStatus;
    visibility: TaskVisibility;
    createdAt: string;
    updatedAt: string;
    userId: string;
    user?: {
        id: string;
        name: string;
    };
}

export interface TasksResponse {
    success: boolean;
    data: {
        tasks: Task[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
}
