'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { X, Search as SearchIcon } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const collections = [
  { label: 'Men', href: '/men' },
  { label: 'Women', href: '/women' },
  { label: 'Accessories', href: '/accessories' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Best Sellers', href: '/best-sellers' },
];

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      const saved = sessionStorage.getItem('sr-recent-searches');
      if (saved) setRecentSearches(JSON.parse(saved));
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5);
    sessionStorage.setItem('sr-recent-searches', JSON.stringify(updated));
    setIsSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  const handleResultClick = () => {
    if (query.trim()) {
      const updated = [query, ...recentSearches.filter((s) => s !== query)].slice(0, 5);
      sessionStorage.setItem('sr-recent-searches', JSON.stringify(updated));
    }
    setIsSearchOpen(false);
  };

  const clearRecent = () => {
    sessionStorage.removeItem('sr-recent-searches');
    setRecentSearches([]);
  };

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-jet/98 backdrop-blur-xl animate-fade-in overflow-y-auto">
      <div className="max-w-3xl mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-16">
        <div className="flex items-center justify-end mb-8">
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-white/70 hover:text-gold transition-colors"
            aria-label="Close search"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="relative border-b border-white/20 focus-within:border-gold transition-colors">
            <SearchIcon
              size={22}
              strokeWidth={1.5}
              className="absolute left-0 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, collections..."
              autoFocus
              className="w-full bg-transparent pl-12 pr-4 py-4 text-xl md:text-2xl text-white placeholder:text-white/30 focus:outline-none"
            />
          </div>
        </form>

        <div className="mt-10">
          {query.trim() === '' ? (
            <>
              {recentSearches.length > 0 && (
                <div className="mb-10">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[10px] tracking-[0.25em] uppercase text-white/40">
                      Recent Searches
                    </p>
                    <button
                      onClick={clearRecent}
                      className="text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-gold transition-colors"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((s) => (
                      <button
                        key={s}
                        onClick={() => setQuery(s)}
                        className="px-4 py-2 border border-white/20 text-xs tracking-wider uppercase text-white/70 hover:border-gold hover:text-gold transition-colors"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4">
                  Popular Collections
                </p>
                <div className="flex flex-wrap gap-2">
                  {collections.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      onClick={() => setIsSearchOpen(false)}
                      className="px-4 py-2 border border-white/20 text-xs tracking-wider uppercase text-white/70 hover:border-gold hover:text-gold transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div>
              <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-6">
                {results.length} {results.length === 1 ? 'result' : 'results'}
              </p>
              {results.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-white/50 mb-2">No results found for "{query}"</p>
                  <p className="text-xs text-white/30 tracking-wide">
                    Try a different search term or browse our collections.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={handleResultClick}
                      className="flex items-center gap-4 p-3 hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-16 h-20 bg-rich overflow-hidden flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs uppercase tracking-wider text-gold/80 mb-1">
                          {product.category}
                        </p>
                        <p className="text-sm text-white group-hover:text-gold transition-colors truncate">
                          {product.name}
                        </p>
                      </div>
                      <p className="text-sm text-white/80 tabular-nums">
                        {formatPrice(product.price)}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
