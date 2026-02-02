import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    /** Button variant */
    variant?: 'primary' | 'secondary' | 'outline';
    /** Loading state */
    loading?: boolean;
    /** Full width button */
    fullWidth?: boolean;
    /** Button size */
    size?: 'sm' | 'md' | 'lg';
}

/**
 * Button component with loading state
 */
export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    loading = false,
    fullWidth = false,
    size = 'md',
    disabled,
    className = '',
    ...props
}) => {
    const classes = [
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        fullWidth && 'btn--full-width',
        loading && 'btn--loading',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <button className={classes} disabled={disabled || loading} {...props}>
            {loading && (
                <span className="btn-spinner">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="47" strokeLinecap="round" />
                    </svg>
                </span>
            )}
            <span className={`btn-content ${loading ? 'btn-content--hidden' : ''}`}>
                {children}
            </span>
        </button>
    );
};
