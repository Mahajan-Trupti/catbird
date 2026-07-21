import React, { useEffect, useState } from 'react';
import { ProductDetailsData } from '../types';

interface Props {
    productId: string;
    onBack: () => void;
}

export const ProductDetails: React.FC<Props> = ({ productId, onBack }) => {
    const [data, setData] = useState<ProductDetailsData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:8000/products/${productId}`)
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [productId]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Analyzing prices...</div>;
    if (!data) return <div>Product not found.</div>;

    const { product, prices, decision } = data;
    const isBuy = decision.decision === "BUY NOW";
    const decisionColor = isBuy ? '#10B981' : '#F59E0B'; // Green vs Amber (using Tailwind colors mentally, but inline style)
    // Actually, constraints say: "Accent (VERY SPARING): #5E6AD2" and "No bright or 'vibe' colors". 
    // "Color Palette — Dark-mode first... Accent: #5E6AD2".
    // "Rules: No gradients... No bright or 'vibe' colors". 
    // But a decision "BUY NOW" usually needs green? 
    // Prompt says: "UI must feel like a calm decision tool... Must NOT feel urgent...".
    // Maybe I should use the Accent color for BUY and a neutral/warning for WAIT?
    // Or just use text.
    // "Large, unmistakable decision badge".
    // I'll use a soft green/yellow text or border, but keep background dark.

    return (
        <div>
            <div style={{ marginBottom: 'var(--spacing-md)' }}>
                <button onClick={onBack} className="text-secondary" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                    ← Back to search
                </button>
            </div>

            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <h2 style={{ margin: 0, fontWeight: 600 }}>{product.name}</h2>
                <div className="text-secondary" style={{ fontSize: 'var(--font-size-sm)' }}>
                    {product.brand} · {product.quantity}
                </div>
            </div>

            {/* DECISION SCREEN / SECTION */}
            <div className="surface-card" style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center', borderColor: decision.decision === 'BUY NOW' ? 'var(--color-accent)' : 'var(--color-border)' }}>
                <div style={{ fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>
                    Recommendation
                </div>
                <div style={{ fontSize: '3rem', fontWeight: 700, color: decision.decision === 'BUY NOW' ? '#E6E8EE' : '#E6E8EE', marginBottom: 'var(--spacing-sm)' }}>
                    {decision.decision}
                </div>

                {/* Confidence Pill */}
                <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.1)', fontSize: '12px', marginBottom: 'var(--spacing-md)' }}>
                    {decision.confidence} Confidence
                </div>

                <p style={{ maxWidth: '400px', margin: '0 auto', lineHeight: '1.5' }}>
                    {decision.reason}
                </p>
            </div>

            {/* COMPARISON SCREEN / SECTION */}
            <h3 style={{ fontSize: 'var(--font-size-md)', marginTop: 'var(--spacing-xl)', marginBottom: 'var(--spacing-md)' }}>Platform Comparison</h3>

            <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                {prices.map((p) => (
                    <div key={p.platform} className="surface-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{ fontWeight: 500 }}>{p.platform}</div>
                            <div className="text-secondary" style={{ fontSize: '12px' }}>
                                {p.in_stock ? 'In Stock' : 'Out of Stock'} · Updated {new Date(p.last_updated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600, marginBottom: '4px' }}>
                                ₹{p.price}
                            </div>
                            <a
                                href={`#${p.platform}`} // Mock link
                                className="btn-secondary"
                                target="_blank"
                                rel="noreferrer"
                                style={{ fontSize: '12px', padding: '4px 8px' }}
                                onClick={(e) => {
                                    // Prevent actual navigation for demo if unwanted, but prompt says "Links open product"
                                    // I'll keep it as a link.
                                }}
                            >
                                Open
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
