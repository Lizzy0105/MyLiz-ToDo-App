import React from 'react';

const Header = () => {
    return (
        <header style={{
            padding: 'var(--spacing-lg)',
            paddingBottom: 'var(--spacing-md)'
        }}>
            <h1 style={{
                fontSize: '2rem',
                fontWeight: '800',
                background: 'var(--gradient-main)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: 'var(--spacing-xs)'
            }}>
                MyLiz ToDo
            </h1>
            <p style={{
                color: 'var(--color-text-light)',
                fontSize: '0.95rem',
                fontWeight: '500'
            }}>
                Let's get things done! ✨
            </p>
        </header>
    );
};

export default Header;
