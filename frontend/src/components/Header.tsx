import React from 'react';

export const Header: React.FC = () => {
    return (
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                {/* Simple Bird Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 7h.01" />
                    <path d="M3.4 18H12a8 8 0 0 0 0-16 8 8 0 0 0 7.7 4.5 8 8 0 0 0 7.7-4.5" />
                    <path d="M22 22v-4" />
                    <path d="M2 22v-4" />
                </svg>
                <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600 }}>catbird</span>
            </div>

            <div className="text-secondary" style={{ fontSize: 'var(--font-size-sm)', cursor: 'pointer' }}>
                Pune · Baner ▾
            </div>
        </header>
    );
};
