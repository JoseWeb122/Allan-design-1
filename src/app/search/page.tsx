'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search as SearchIcon, X } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

const collections = [
  { label: 'Men', href: '/men' },
  { label: 'Women', href: '/women' },
  { label: 'Accessories', href: '/accessories' },
  { label: 'New Arrivals', href: '/new-arrivals' },
  { label: 'Best Sellers', href: '/best-sellers' },
];

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-[1800px] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mx-auto mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3 text-center">
            Search Solid Racks
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-center">
            Find Your Piece
          </h1>
          <form action="/search" method="get" className="relative border-b-2 border-white/20 focus-within:border-gold transition-colors">
            <SearchIcon size={20} strokeWidth={1.5} className="absolute left-0 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              name="q"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, categories..."
              className="w-full bg-transparent pl-10 pr-10 py-4 text-lg text-white placeholder:text-white/30 focus:outline-none"
              autoFocus
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white/40 hover:text-gold transition-colors"
              >
                <X size={18} />
              </button>
            )}
          </form>
        </div>

        {query.trim() === '' ? (
          <div className="max-w-2xl mx-auto">
            <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 mb-4 text-center">
              Browse Collections
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {collections.map((c) => (
                <Link
                  key={c.label}
                  href={c.href}
                  className="px-4 py-2.5 border border-white/20 text-xs tracking-wider uppercase text-white/70 hover:border-gold hover:text-gold transition-colors"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs tracking-wider uppercase text-white/60 mb-6 text-center">
              {results.length} {results.length === 1 ? 'result' : 'results'} for "{query}"
            </p>
            {results.length === 0 ? (
              <div className="text-center py-16 border border-white/10">
                <p className="text-white/70 mb-2">No results found for "{query}"</p>
                <p className="text-sm text-white/40 mb-8">
                  Try a different search term or browse our collections.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {collections.map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      className="px-4 py-2.5 border border-white/20 text-xs tracking-wider uppercase text-white/70 hover:border-gold hover:text-gold transition-colors"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="pt-40 text-center text-white/60">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
