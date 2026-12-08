'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart, addToRecentlyViewed } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showSizePicker, setShowSizePicker] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.sizes.length === 1) {
      addToCart(product, product.sizes[0], product.colors[0].name, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
      return;
    }
    setShowSizePicker(true);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    addToCart(product, size, product.colors[0].name, 1);
    setShowSizePicker(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className={cn('product-card group', className)}>
      <Link
        href={`/product/${product.slug}`}
        onClick={() => addToRecentlyViewed(product.id)}
        className="block"
      >
        <div className="relative img-zoom bg-rich aspect-[3/4] overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="primary-img absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            loading="lazy"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              className="hover-img absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
              loading="lazy"
            />
          )}

          {/* Badge */}
          {product.badge && (
            <span
              className={cn(
                'absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase px-2.5 py-1 font-semibold',
                product.badge === 'NEW'
                  ? 'bg-gold text-jet'
                  : 'bg-white text-jet'
              )}
            >
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={cn(
              'absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full transition-all hover:bg-black/70',
              isWishlisted ? 'text-gold' : 'text-white/80 hover:text-gold'
            )}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart
              size={15}
              strokeWidth={1.5}
              fill={isWishlisted ? 'currentColor' : 'none'}
              className={isWishlisted ? 'heart-active' : ''}
            />
          </button>

          {/* Quick add bar */}
          <div className="quick-add absolute bottom-0 left-0 right-0 overflow-hidden">
            {showSizePicker ? (
              <div className="bg-jet/95 backdrop-blur-md p-3 animate-fade-in">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-2 text-center">Select Size</p>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleSizeSelect(size);
                      }}
                      className="w-9 h-9 text-xs border border-white/20 text-white hover:border-gold hover:text-gold transition-colors flex items-center justify-center"
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setShowSizePicker(false);
                  }}
                  className="w-full mt-2 text-[10px] tracking-widest uppercase text-white/50 hover:text-white transition-colors py-1"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={handleQuickAdd}
                disabled={added}
                className={cn(
                  'w-full py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all',
                  added
                    ? 'bg-gold text-jet'
                    : 'bg-white/95 text-jet hover:bg-gold'
                )}
              >
                {added ? '✓ Added to Bag' : 'Quick Add'}
              </button>
            )}
          </div>
        </div>

        <div className="pt-4 px-1">
          <p className="text-[10px] tracking-[0.2em] uppercase text-gold/80 mb-1.5">
            {product.category}
          </p>
          <h3 className="text-sm text-white leading-snug mb-2 group-hover:text-gold transition-colors line-clamp-2 min-h-[2.5rem]">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-sm text-white/90 tabular-nums font-medium">
              {formatPrice(product.price)}
            </p>
            <div className="flex gap-1">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  className="w-3 h-3 rounded-full border border-white/20"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
