'use client';

import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useStore();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[65] bg-black/60 backdrop-blur-sm transition-opacity duration-400 ${
          isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full sm:w-[440px] z-[65] bg-jet border-l border-gold/10 flex flex-col transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gold/10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} strokeWidth={1.5} className="text-gold" />
            <h2 className="text-sm tracking-[0.2em] uppercase font-medium">Shopping Bag</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-white/70 hover:text-gold transition-colors"
            aria-label="Close cart"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={48} strokeWidth={1} className="text-white/20 mb-6" />
            <p className="text-lg text-white mb-2">Your bag is empty</p>
            <p className="text-sm text-white/50 mb-8">
              Add pieces you love to your bag and they will appear here.
            </p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="btn-gold px-8 py-3 text-xs tracking-[0.2em] uppercase font-medium"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 animate-fade-in"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="w-24 h-32 bg-rich flex-shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-sm text-white hover:text-gold transition-colors leading-snug"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() =>
                          removeFromCart(item.productId, item.size, item.color)
                        }
                        className="text-white/40 hover:text-red-400 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="text-xs text-white/50 mt-1">
                      Size: {item.size}
                      <span className="mx-1.5">·</span>
                      {item.color}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-white/20">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} strokeWidth={2} />
                        </button>
                        <span className="w-8 text-center text-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.productId,
                              item.size,
                              item.color,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} strokeWidth={2} />
                        </button>
                      </div>
                      <p className="text-sm tabular-nums text-white/90">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gold/10 px-6 py-5 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Shipping</span>
                  <span className="text-white/60 text-xs">Calculated at checkout</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-white/10">
                  <span className="text-xs tracking-[0.2em] uppercase text-white">Total</span>
                  <span className="text-lg tabular-nums font-medium text-gold">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
              <p className="text-[10px] text-white/40 text-center tracking-wider">
                Taxes and shipping calculated at checkout
              </p>
              <Link
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="btn-gold block w-full text-center py-4 text-xs tracking-[0.25em] uppercase font-semibold"
              >
                Proceed to Checkout
              </Link>
              <button
                onClick={() => setIsCartOpen(false)}
                className="block w-full text-center py-3 text-xs tracking-[0.2em] uppercase text-white/60 hover:text-gold transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
