import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input, Button, Alert } from '../../components';
import { useAuth } from '../../contexts';
import './LoginPage.css';

/**
 * Login page component
 */
export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const { login, loading, error, clearError } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [formErrors, setFormErrors] = useState({
        email: '',
        password: '',
    });

    const validateForm = (): boolean => {
        const errors = {
            email: '',
            password: '',
        };
        let isValid = true;

        if (!formData.email) {
            errors.email = 'Email é obrigatório';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Email inválido';
            isValid = false;
        }

        if (!formData.password) {
            errors.password = 'Senha é obrigatória';
            isValid = false;
        } else if (formData.password.length < 6) {
            errors.password = 'Senha deve ter pelo menos 6 caracteres';
            isValid = false;
        }

        setFormErrors(errors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        if (!validateForm()) return;

        try {
            await login(formData.email, formData.password);
            navigate('/');
        } catch {
            // Error is handled by context
        }
    };

    const handleChange = (field: keyof typeof formData) => (value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error on change
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card animate-fade-in">
                <h1 className="auth-title">Login</h1>

                {error && (
                    <Alert
                        variant="error"
                        message={error}
                        onDismiss={clearError}
                    />
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <Input
                        type="email"
                        placeholder="Email"
                        icon="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        error={formErrors.email}
                        disabled={loading}
                        autoComplete="email"
                    />

                    <Input
                        type="password"
                        placeholder="Senha"
                        icon="lock"
                        value={formData.password}
                        onChange={handleChange('password')}
                        error={formErrors.password}
                        disabled={loading}
                        autoComplete="current-password"
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                    >
                        Login
                    </Button>
                </form>

                <p className="auth-footer">
                    Não tem conta? <Link to="/register">Registre-se</Link>
                </p>
            </div>
        </div>
    );
};
