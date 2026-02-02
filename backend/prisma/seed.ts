import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // Create a system user for public tasks
    const hashedPassword = await bcrypt.hash('system123', 10);

    const systemUser = await prisma.user.upsert({
        where: { email: 'system@taskscheduler.com' },
        update: {},
        create: {
            email: 'system@taskscheduler.com',
            password: hashedPassword,
            name: 'System',
        },
    });

    console.log('✅ System user created:', systemUser.email);

    // Create sample public tasks
    const publicTasks = [
        {
            title: 'Welcome to Task Scheduler',
            description: 'This is a sample public task. You can view all public tasks without authentication.',
            status: 'COMPLETED' as const,
            visibility: 'PUBLIC' as const,
        },
        {
            title: 'Learn how to create tasks',
            description: 'Register an account and start creating your own tasks. You can set them as private or public.',
            status: 'PENDING' as const,
            visibility: 'PUBLIC' as const,
        },
        {
            title: 'Explore the API endpoints',
            description: 'Check out the available endpoints: GET /api/tasks/public, POST /api/tasks, and more.',
            status: 'IN_PROGRESS' as const,
            visibility: 'PUBLIC' as const,
        },
        {
            title: 'Build your frontend',
            description: 'Connect your frontend application to this backend API using JWT authentication.',
            status: 'PENDING' as const,
            visibility: 'PUBLIC' as const,
        },
        {
            title: 'Set up Docker environment',
            description: 'Run docker compose up -d to start PostgreSQL and the backend in containers.',
            status: 'COMPLETED' as const,
            visibility: 'PUBLIC' as const,
        },
    ];

    for (const task of publicTasks) {
        const existingTask = await prisma.task.findFirst({
            where: { title: task.title, userId: systemUser.id },
        });

        if (!existingTask) {
            await prisma.task.create({
                data: {
                    ...task,
                    userId: systemUser.id,
                },
            });
            console.log(`✅ Created task: ${task.title}`);
        } else {
            console.log(`⏭️ Task already exists: ${task.title}`);
        }
    }

    console.log('🌱 Seed completed!');
}

main()
    .catch((e) => {
        console.error('❌ Seed error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
