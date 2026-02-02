import type { LoginCredentials, RegisterCredentials, AuthResponse, ApiError, User, TasksResponse, Task } from '../types';

// Use relative path - works with nginx proxy in Docker and can be configured in dev
const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';

/**
 * Generic fetch wrapper with error handling
 */
async function fetchApi<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const url = `${API_BASE}${endpoint}`;

    // Properly merge headers - don't let options overwrite Content-Type
    const config: RequestInit = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string>),
        },
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
        const error = data as ApiError;
        throw new Error(error.error?.message || 'Erro desconhecido');
    }

    return data as T;
}

/**
 * Authentication API calls
 */
export const authApi = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        return fetchApi<AuthResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    },

    register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
        return fetchApi<AuthResponse>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    },

    me: async (token: string): Promise<{ success: boolean; data: { user: User } }> => {
        return fetchApi('/auth/me', {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};

export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    visibility?: 'PRIVATE' | 'PUBLIC';
}

export interface UpdateTaskInput {
    title?: string;
    description?: string;
    status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
    visibility?: 'PRIVATE' | 'PUBLIC';
}

interface TaskResponse {
    success: boolean;
    data: { task: Task };
}

/**
 * Tasks API calls
 */
export const tasksApi = {
    getPublicTasks: async (params?: { page?: number; limit?: number; status?: string }): Promise<TasksResponse> => {
        const query = new URLSearchParams();
        query.append('visibility', 'public');
        if (params?.page) query.append('page', params.page.toString());
        if (params?.limit) query.append('limit', params.limit.toString());
        if (params?.status) query.append('status', params.status);

        return fetchApi<TasksResponse>(`/tasks?${query.toString()}`, {
            method: 'GET',
        });
    },

    getTasks: async (
        token: string,
        params?: { visibility?: string; status?: string; page?: number; limit?: number }
    ): Promise<TasksResponse> => {
        const query = new URLSearchParams();
        if (params?.visibility) query.set('visibility', params.visibility);
        if (params?.status) query.set('status', params.status);
        if (params?.page) query.set('page', params.page.toString());
        if (params?.limit) query.set('limit', params.limit.toString());

        return fetchApi<TasksResponse>(`/tasks?${query.toString()}`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },

    createTask: async (token: string, data: CreateTaskInput): Promise<TaskResponse> => {
        return fetchApi<TaskResponse>('/tasks', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        });
    },

    updateTask: async (token: string, taskId: string, data: UpdateTaskInput): Promise<TaskResponse> => {
        return fetchApi<TaskResponse>(`/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(data),
        });
    },

    deleteTask: async (token: string, taskId: string): Promise<{ success: boolean }> => {
        return fetchApi<{ success: boolean }>(`/tasks/${taskId}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};
