'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';
import Logo from '@/components/Logo';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, setIsCartOpen } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">Shopping Bag</h1>
        <p className="text-sm text-white/60 mb-10">
          {cart.length === 0
            ? 'Your bag is currently empty.'
            : `${cart.reduce((s, i) => s + i.quantity, 0)} item${cart.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''} in your bag`}
        </p>

        {cart.length === 0 ? (
          <div className="text-center py-20 border border-white/10">
            <ShoppingBag size={48} strokeWidth={1} className="text-white/20 mx-auto mb-6" />
            <p className="text-lg text-white mb-2">Your bag is empty</p>
            <p className="text-sm text-white/50 mb-8">
              Explore our collections and find pieces that define your style.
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
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10 lg:gap-14">
            <div className="space-y-5">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 md:gap-6 border border-white/10 p-4 md:p-5 animate-fade-in"
                >
                  <Link href={`/product/${item.product.slug}`} className="w-24 md:w-32 h-32 md:h-40 bg-rich overflow-hidden flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="text-sm md:text-base text-white hover:text-gold transition-colors leading-snug"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-white/50 mt-1.5">
                          Size: {item.size} <span className="mx-1.5">·</span> {item.color}
                        </p>
                      </div>
                      <p className="text-sm md:text-base tabular-nums font-medium">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex-1" />

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-white/20">
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                          className="w-9 h-9 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus size={12} strokeWidth={2} />
                        </button>
                        <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                          className="w-9 h-9 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                          aria-label="Increase"
                        >
                          <Plus size={12} strokeWidth={2} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId, item.size, item.color)}
                        className="flex items-center gap-1.5 text-xs tracking-wider uppercase text-white/50 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <Link href="/" className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white/70 hover:text-gold transition-colors mt-4">
                ← Continue Shopping
              </Link>
            </div>

            {/* Order summary */}
            <div className="lg:sticky lg:top-28 h-fit bg-rich border border-white/10 p-6 md:p-8">
              <h2 className="text-sm tracking-[0.2em] uppercase font-semibold mb-6">Order Summary</h2>
              <div className="space-y-3 pb-5 border-b border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Shipping</span>
                  <span className="text-white/60 text-xs">Calculated at checkout</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Estimated tax</span>
                  <span className="text-white/60 text-xs">Calculated at checkout</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-4">
                <span className="text-[11px] tracking-[0.2em] uppercase font-semibold">Total</span>
                <span className="text-xl font-medium text-gold tabular-nums">{formatPrice(cartTotal)}</span>
              </div>
              <p className="text-[10px] text-white/40 text-center mb-5 tracking-wider">
                Shipping & taxes calculated at checkout
              </p>
              <Link
                href="/checkout"
                className="btn-gold w-full flex items-center justify-center gap-2 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
              >
                Proceed to Checkout <ArrowRight size={14} />
              </Link>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center">
                <Logo variant="horizontal" color="white-gold" className="opacity-60" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
