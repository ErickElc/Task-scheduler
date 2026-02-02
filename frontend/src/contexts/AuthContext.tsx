import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AuthState } from '../types';
import { authApi } from '../services';

interface AuthContextType extends AuthState {
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'task_scheduler_token';

/**
 * AuthProvider component for managing authentication state
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        token: null,
        loading: true,
        error: null,
    });

    // Check for existing token on mount
    useEffect(() => {
        const checkAuth = async () => {
            const storedToken = localStorage.getItem(TOKEN_KEY);

            if (storedToken) {
                try {
                    const response = await authApi.me(storedToken);
                    setState({
                        user: response.data.user,
                        token: storedToken,
                        loading: false,
                        error: null,
                    });
                } catch {
                    localStorage.removeItem(TOKEN_KEY);
                    setState({
                        user: null,
                        token: null,
                        loading: false,
                        error: null,
                    });
                }
            } else {
                setState(prev => ({ ...prev, loading: false }));
            }
        };

        checkAuth();
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        setState(prev => ({ ...prev, loading: true, error: null }));

        try {
            const response = await authApi.login({ email, password });
            const { user, token } = response.data;

            localStorage.setItem(TOKEN_KEY, token);
            setState({
                user,
                token,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao fazer login',
            }));
            throw error;
        }
    }, []);

    const register = useCallback(async (name: string, email: string, password: string) => {
        setState(prev => ({ ...prev, loading: true, error: null }));

        try {
            const response = await authApi.register({ name, email, password });
            const { user, token } = response.data;

            localStorage.setItem(TOKEN_KEY, token);
            setState({
                user,
                token,
                loading: false,
                error: null,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: error instanceof Error ? error.message : 'Erro ao criar conta',
            }));
            throw error;
        }
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setState({
            user: null,
            token: null,
            loading: false,
            error: null,
        });
    }, []);

    const clearError = useCallback(() => {
        setState(prev => ({ ...prev, error: null }));
    }, []);

    return (
        <AuthContext.Provider
            value={{
                ...state,
                login,
                register,
                logout,
                clearError,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Hook to access authentication context
 */
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
