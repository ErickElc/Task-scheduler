/**
 * User Model
 * Represents an authenticated user in the system
 */

export interface User {
    /** Unique identifier (UUID) */
    id: string;

    /** User's email address (unique) */
    email: string;

    /** Hashed password (bcrypt) */
    password: string;

    /** User's display name */
    name: string;

    /** Account creation timestamp */
    createdAt: Date;

    /** Last update timestamp */
    updatedAt: Date;

    /** User's tasks (relation) */
    tasks?: Task[];
}

/**
 * User data for registration
 */
export interface CreateUserInput {
    email: string;
    password: string;
    name: string;
}

/**
 * User data for login
 */
export interface LoginInput {
    email: string;
    password: string;
}

/**
 * Safe user data (without password)
 */
export interface UserResponse {
    id: string;
    email: string;
    name: string;
    createdAt: Date;
}

// Import Task type
import { Task } from './Task';
