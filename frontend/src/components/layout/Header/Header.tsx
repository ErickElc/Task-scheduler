import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

interface HeaderProps {
    /** Whether user is authenticated */
    isAuthenticated?: boolean;
    /** User name to display */
    userName?: string;
    /** Logout handler */
    onLogout?: () => void;
}

/**
 * Application header with navigation
 */
export const Header: React.FC<HeaderProps> = ({
    isAuthenticated = false,
    userName,
    onLogout,
}) => {
    const location = useLocation();
    const isLoginPage = location.pathname === '/login';
    const isRegisterPage = location.pathname === '/register';

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    Task Scheduler
                </Link>

                <nav className="header-nav">
                    {isAuthenticated ? (
                        <>
                            <span className="header-greeting">Olá, {userName}</span>
                            <button className="header-btn header-btn--outline" onClick={onLogout}>
                                Sair
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className={`header-link ${isLoginPage ? 'header-link--active' : ''}`}
                            >
                                Entrar
                            </Link>
                            <Link
                                to="/register"
                                className={`header-btn header-btn--primary ${isRegisterPage ? 'header-btn--active' : ''}`}
                            >
                                Registrar
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};
