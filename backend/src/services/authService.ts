import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface RegisterInput {
    email: string;
    password: string;
    name: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface AuthResult {
    user: {
        id: string;
        email: string;
        name: string;
        createdAt: Date;
    };
    token: string;
}

export const authService = {
    register: async (input: RegisterInput): Promise<AuthResult> => {
        const { email, password, name } = input;

        // Check if user exists
        const existingUser = await userRepository.findByEmail(email);
        if (existingUser) {
            throw { status: 400, message: 'User with this email already exists.' };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await userRepository.create({
            email,
            password: hashedPassword,
            name,
        });

        // Generate token
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });

        return { user: user as AuthResult['user'], token };
    },

    login: async (input: LoginInput): Promise<AuthResult> => {
        const { email, password } = input;

        // Find user
        const user = await userRepository.findByEmail(email);
        if (!user) {
            throw { status: 401, message: 'Invalid email or password.' };
        }

        // Compare password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            throw { status: 401, message: 'Invalid email or password.' };
        }

        // Generate token
        const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });

        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt,
            },
            token,
        };
    },

    getUserById: async (id: string) => {
        const user = await userRepository.findById(id);
        if (!user) {
            throw { status: 404, message: 'User not found.' };
        }
        return user;
    },
};
