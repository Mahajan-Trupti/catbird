import { useState } from 'react';
import { Header } from './components/Header';
import { SearchScreen } from './components/SearchScreen';
import { ProductDetails } from './components/ProductDetails';
import { Product } from './types';

function App() {
  const [view, setView] = useState<'search' | 'product'>('search');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const handleSearch = async (query: string) => {
    try {
      const res = await fetch(`http://localhost:8000/search?q=${query}`);
      const data = await res.json();
      setSearchResults(data.results);
      // For MVP, if results found, auto select first to skip intermediate "List" screen if multiple?
      // Or show list. Prompt says "1. Home/Search... 2. Product Comparison".
      // If I show a list, it's a new screen.
      // Let's toggle a simple list below search bar if results exist.
    } catch (err) {
      console.error(err);
    }
  };

  const selectProduct = (id: string) => {
    setSelectedProductId(id);
    setView('product');
    setSearchResults([]); // Clear search results clean up
  };

  return (
    <>
      <Header />

      {view === 'search' && (
        <>
          <SearchScreen onSearch={handleSearch} />

          {/* Simple Search Results Dropdown/List */}
          {searchResults.length > 0 && (
            <div style={{ marginTop: 'var(--spacing-md)' }}>
              {searchResults.map((p: any) => (
                <div
                  key={p.id}
                  className="surface-card"
                  style={{ marginBottom: 'var(--spacing-sm)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  onClick={() => selectProduct(p.id)}
                >
                  <div>
                    <div style={{ fontWeight: 500 }}>{p.name}</div>
                    <div className="text-secondary" style={{ fontSize: '12px' }}>{p.brand} · {p.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 600 }}>
                    from ₹{p.min_price}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {view === 'product' && selectedProductId && (
        <ProductDetails
          productId={selectedProductId}
          onBack={() => setView('search')}
        />
      )}
    </>
  );
}

export default App;
