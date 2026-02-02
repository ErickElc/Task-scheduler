import prisma from '../config/database';
import { TaskStatus, TaskVisibility, Prisma } from '@prisma/client';

export interface TaskFilters {
    userId?: string;
    visibility?: TaskVisibility;
    status?: TaskStatus;
    OR?: Prisma.TaskWhereInput[];
}

export interface PaginationOptions {
    skip?: number;
    take?: number;
}

export interface CreateTaskData {
    title: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
    userId: string;
}

export interface UpdateTaskData {
    title?: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
}

export const taskRepository = {
    findMany: async (
        filters: TaskFilters,
        pagination?: PaginationOptions,
        includeUser = false
    ) => {
        const queryOptions: any = {
            where: filters,
            orderBy: { createdAt: 'desc' as const },
        };

        if (pagination?.skip !== undefined) {
            queryOptions.skip = pagination.skip;
        }
        if (pagination?.take !== undefined) {
            queryOptions.take = pagination.take;
        }

        if (includeUser) {
            queryOptions.include = {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            };
        }

        return prisma.task.findMany(queryOptions);
    },

    count: async (filters: TaskFilters) => {
        return prisma.task.count({ where: filters });
    },

    findById: async (id: string) => {
        return prisma.task.findUnique({ where: { id } });
    },

    findByIdWithUser: async (id: string) => {
        return prisma.task.findUnique({
            where: { id },
            include: {
                user: {
                    select: { id: true, name: true },
                },
            },
        });
    },

    findByIdAndUserId: async (id: string, userId: string) => {
        return prisma.task.findFirst({
            where: { id, userId },
        });
    },

    findPublicById: async (id: string) => {
        return prisma.task.findFirst({
            where: { id, visibility: 'PUBLIC' },
            include: {
                user: {
                    select: { id: true, name: true },
                },
            },
        });
    },

    create: async (data: CreateTaskData) => {
        return prisma.task.create({ data });
    },

    update: async (id: string, data: UpdateTaskData) => {
        return prisma.task.update({ where: { id }, data });
    },

    delete: async (id: string) => {
        return prisma.task.delete({ where: { id } });
    },
};
