// Task status enum values (matching Prisma schema)
export const TaskStatus = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
} as const;

export type TaskStatusType = (typeof TaskStatus)[keyof typeof TaskStatus];

// Task visibility enum values (matching Prisma schema)
export const TaskVisibility = {
    PRIVATE: 'PRIVATE',
    PUBLIC: 'PUBLIC',
} as const;

export type TaskVisibilityType = (typeof TaskVisibility)[keyof typeof TaskVisibility];

/**
 * Validate task status
 */
export const isValidStatus = (status: string): boolean => {
    return Object.values(TaskStatus).includes(status as TaskStatusType);
};

/**
 * Validate task visibility
 */
export const isValidVisibility = (visibility: string): boolean => {
    return Object.values(TaskVisibility).includes(visibility as TaskVisibilityType);
};
