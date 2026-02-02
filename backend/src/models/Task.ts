/**
 * Task Model
 * Represents a task belonging to a user
 */

/**
 * Task status enum
 * - PENDING: Task has not been started
 * - IN_PROGRESS: Task is currently being worked on
 * - COMPLETED: Task has been finished
 */
export enum TaskStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
}

/**
 * Task visibility enum
 * - PRIVATE: Only visible to the owner
 * - PUBLIC: Visible to all users
 */
export enum TaskVisibility {
    PRIVATE = 'PRIVATE',
    PUBLIC = 'PUBLIC',
}

export interface Task {
    /** Unique identifier (UUID) */
    id: string;

    /** Task title */
    title: string;

    /** Optional task description */
    description: string | null;

    /** Current task status */
    status: TaskStatus;

    /** Task visibility (PRIVATE or PUBLIC) */
    visibility: TaskVisibility;

    /** Creation timestamp */
    createdAt: Date;

    /** Last update timestamp */
    updatedAt: Date;

    /** Owner user ID (foreign key) */
    userId: string;

    /** Owner user (relation) */
    user?: User;
}

/**
 * Data required to create a task
 */
export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
}

/**
 * Data for updating a task
 */
export interface UpdateTaskInput {
    title?: string;
    description?: string;
    status?: TaskStatus;
    visibility?: TaskVisibility;
}

// Import User type
import { User } from './User';
