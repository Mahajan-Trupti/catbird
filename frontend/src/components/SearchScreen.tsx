import React, { useState } from 'react';

interface SearchScreenProps {
    onSearch: (query: string) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '20vh' }}>
            <h1 style={{ fontWeight: 400, marginBottom: 'var(--spacing-sm)', textAlign: 'center' }}>
                Compare prices and decide when to buy.
            </h1>

            <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '400px', marginTop: 'var(--spacing-lg)' }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for a product (e.g. milk, bread)"
                    style={{
                        width: '100%',
                        padding: 'var(--spacing-md)',
                        borderRadius: '12px',
                        border: '1px solid var(--color-border)',
                        backgroundColor: 'var(--color-surface)',
                        color: 'var(--color-text-primary)',
                        fontSize: 'var(--font-size-md)',
                        outline: 'none'
                    }}
                    autoFocus
                />
            </form>
        </div>
    );
};
