import prisma from '../config/database';

export interface CreateUserData {
    email: string;
    password: string;
    name: string;
}

export const userRepository = {
    findByEmail: async (email: string) => {
        return prisma.user.findUnique({
            where: { email },
        });
    },

    findById: async (id: string) => {
        return prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });
    },

    create: async (data: CreateUserData) => {
        return prisma.user.create({
            data,
            select: {
                id: true,
                email: true,
                name: true,
                createdAt: true,
            },
        });
    },
};
