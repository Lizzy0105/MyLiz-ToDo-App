import React from 'react';
import { Sparkles } from 'lucide-react';

const EmptyState = ({ filter }) => {
    const messages = {
        'All': "You're all caught up! Time to relax.",
        'Active': "No active tasks. Great job!",
        'Completed': "No completed tasks yet. Get to work!"
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 20px',
            textAlign: 'center',
            color: 'var(--color-text-light)'
        }}>
            <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(255,255,255,0.5)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 'var(--spacing-md)'
            }}>
                <Sparkles size={40} color="var(--color-primary)" />
            </div>
            <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                {messages[filter] || messages['All']}
            </p>
        </div>
    );
};

export default EmptyState;
