'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-[1800px] mx-auto px-5 md:px-10">
        <div className="text-center mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Your Saved Pieces</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">Wishlist</h1>
          <p className="text-sm text-white/60">
            {wishlistProducts.length === 0
              ? 'Your wishlist is empty.'
              : `${wishlistProducts.length} item${wishlistProducts.length !== 1 ? 's' : ''} saved for later`}
          </p>
        </div>

        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20 border border-white/10 max-w-lg mx-auto">
            <Heart size={48} strokeWidth={1} className="text-white/20 mx-auto mb-6" />
            <p className="text-lg text-white mb-2">No saved items yet</p>
            <p className="text-sm text-white/50 mb-8">
              Tap the heart icon on any product to save pieces you love for later.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/men" className="btn-gold px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-semibold">
                Shop Men
              </Link>
              <Link href="/women" className="btn-outline-white px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-medium">
                Shop Women
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {wishlistProducts.map((product) => (
                <div key={product.id} className="relative">
                  <ProductCard product={product} />
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-2 right-2 z-10 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-red-400 hover:bg-black/80 transition-colors lg:hidden"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white/70 hover:text-gold transition-colors">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
