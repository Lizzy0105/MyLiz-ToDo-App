import React from 'react';

const FilterBar = ({ currentFilter, onFilterChange }) => {
    const filters = ['All', 'Active', 'Completed'];

    return (
        <div style={{
            display: 'flex',
            gap: 'var(--spacing-sm)',
            padding: '0 var(--spacing-md)',
            marginBottom: 'var(--spacing-md)',
            overflowX: 'auto',
            paddingBottom: '4px'
        }}>
            {filters.map(filter => (
                <button
                    key={filter}
                    onClick={() => onFilterChange(filter)}
                    style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-full)',
                        background: currentFilter === filter ? 'var(--color-text)' : 'white',
                        color: currentFilter === filter ? 'white' : 'var(--color-text)',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        boxShadow: currentFilter === filter ? 'var(--shadow-md)' : 'none',
                        border: '1px solid transparent',
                        transition: 'all 0.2s ease'
                    }}
                >
                    {filter}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
