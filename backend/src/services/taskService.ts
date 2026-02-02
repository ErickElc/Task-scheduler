import { TaskStatus, TaskVisibility } from '@prisma/client';
import { taskRepository, TaskFilters, UpdateTaskData } from '../repositories/taskRepository';
import { parsePagination, buildPaginationMeta } from '../utils';

export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
}

export interface UpdateTaskInput {
    title?: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
}

export interface GetTasksOptions {
    userId?: string;
    visibility?: 'public' | 'private' | 'all';
    status?: TaskStatus;
    query?: any;
}

// Visibility strategies map
const visibilityStrategies = {
    public: async (_userId?: string): Promise<{ filters: TaskFilters; includeUser: boolean }> => ({
        filters: { visibility: TaskVisibility.PUBLIC },
        includeUser: true,
    }),

    private: async (userId?: string): Promise<{ filters: TaskFilters; includeUser: boolean }> => {
        if (!userId) {
            throw { status: 401, message: 'Authentication required for private tasks.' };
        }
        return {
            filters: { userId },
            includeUser: false,
        };
    },

    all: async (userId?: string): Promise<{ filters: TaskFilters; includeUser: boolean }> => {
        if (!userId) {
            throw { status: 401, message: 'Authentication required.' };
        }
        return {
            filters: { OR: [{ userId }, { visibility: TaskVisibility.PUBLIC }] },
            includeUser: true,
        };
    },
};

// Default visibility based on auth - show all when logged in (user's + public tasks)
const getDefaultVisibility = (userId?: string): 'public' | 'all' => {
    return userId ? 'all' : 'public';
};

export const taskService = {
    /**
     * Get tasks list based on visibility option
     */
    getList: async (options: GetTasksOptions) => {
        const { userId, visibility, status, query = {} } = options;
        const pagination = parsePagination(query);

        // Determine visibility strategy (normalize to lowercase)
        const requestedVisibility = visibility?.toLowerCase() as 'public' | 'private' | 'all' | undefined;
        const visibilityType = requestedVisibility && visibilityStrategies[requestedVisibility]
            ? requestedVisibility
            : getDefaultVisibility(userId);

        const strategy = visibilityStrategies[visibilityType];
        if (!strategy) {
            throw { status: 400, message: `Invalid visibility: ${visibility}` };
        }

        const { filters, includeUser } = await strategy(userId);

        // Add status filter if provided
        const finalFilters = status ? { ...filters, status } : filters;

        // Execute queries
        const total = await taskRepository.count(finalFilters);

        const paginationOptions = pagination.isPaginated
            ? { skip: pagination.skip, take: pagination.limit }
            : undefined;

        const tasks = await taskRepository.findMany(finalFilters, paginationOptions, includeUser);

        // Build response
        return {
            tasks,
            ...(pagination.isPaginated && {
                pagination: buildPaginationMeta(total, pagination.page!, pagination.limit!),
            }),
        };
    },

    getById: async (id: string, userId: string) => {
        // Check user's own task first
        let task = await taskRepository.findByIdAndUserId(id, userId);

        // Fallback to public task
        if (!task) {
            task = await taskRepository.findPublicById(id);
        }

        if (!task) {
            throw { status: 404, message: 'Task not found.' };
        }

        return task;
    },

    create: async (userId: string, input: CreateTaskInput) => {
        return taskRepository.create({
            title: input.title,
            description: input.description,
            status: input.status ?? TaskStatus.PENDING,
            visibility: input.visibility ?? TaskVisibility.PRIVATE,
            userId,
        });
    },

    update: async (id: string, input: UpdateTaskInput) => {
        const data: UpdateTaskData = {};
        if (input.title) data.title = input.title;
        if (input.description !== undefined) data.description = input.description;
        if (input.status) data.status = input.status;
        if (input.visibility) data.visibility = input.visibility;

        return taskRepository.update(id, data);
    },

    delete: async (id: string) => {
        await taskRepository.delete(id);
        return { message: 'Task deleted successfully.' };
    },
};
