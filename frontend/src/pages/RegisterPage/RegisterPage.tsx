import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Input, Button, Alert } from '../../components';
import { useAuth } from '../../contexts';
import './RegisterPage.css';

/**
 * Register page component
 */
export const RegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const { register, loading, error, clearError } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });
    const [formErrors, setFormErrors] = useState({
        name: '',
        email: '',
        password: '',
    });

    const validateForm = (): boolean => {
        const errors = {
            name: '',
            email: '',
            password: '',
        };
        let isValid = true;

        if (!formData.name) {
            errors.name = 'Nome é obrigatório';
            isValid = false;
        } else if (formData.name.length < 2) {
            errors.name = 'Nome deve ter pelo menos 2 caracteres';
            isValid = false;
        }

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
            await register(formData.name, formData.email, formData.password);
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
                <h1 className="auth-title">Registro</h1>

                {error && (
                    <Alert
                        variant="error"
                        message={error}
                        onDismiss={clearError}
                    />
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <Input
                        type="text"
                        placeholder="Usuário"
                        icon="user"
                        value={formData.name}
                        onChange={handleChange('name')}
                        error={formErrors.name}
                        disabled={loading}
                        autoComplete="name"
                    />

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
                        autoComplete="new-password"
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        loading={loading}
                    >
                        Criar Conta
                    </Button>
                </form>

                <p className="auth-footer">
                    Já tem conta? <Link to="/login">Entrar</Link>
                </p>
            </div>
        </div>
    );
};
