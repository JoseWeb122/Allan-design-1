'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, Minus, Plus, ChevronDown, ChevronUp, Truck, RotateCcw, Shield, Check, ArrowRight } from 'lucide-react';
import { getProductBySlug, products } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { cn, formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import SizeGuideModal from '@/components/SizeGuideModal';
import Logo from '@/components/Logo';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);

  const { addToCart, wishlist, toggleWishlist, addToRecentlyViewed, recentlyViewed } = useStore();

  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product.id);
      setSelectedColor(product.colors[0]?.name || null);
      setSelectedSize(null);
      setQuantity(1);
      setActiveImage(0);
      setError('');
      window.scrollTo(0, 0);
    }
  }, [product?.id, addToRecentlyViewed]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center pt-24">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-white/60 mb-8">The product you're looking for doesn't exist.</p>
        <Link href="/men" className="btn-gold px-8 py-3 text-xs tracking-[0.2em] uppercase">
          Shop Men
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setError('Please select a size.');
      return;
    }
    if (!selectedColor) {
      setError('Please select a color.');
      return;
    }
    setError('');
    addToCart(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  // Related products (same category, exclude current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // You may also like - different category
  const youMayAlsoLike = products
    .filter((p) => p.category !== product.category && p.id !== product.id)
    .slice(0, 4);

  const recentlyViewedProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="pt-24 lg:pt-28 pb-20">
      <div className="max-w-[1800px] mx-auto px-5 md:px-10 lg:px-16">
        {/* Breadcrumbs */}
        <nav className="text-[10px] tracking-[0.2em] uppercase text-white/50 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/${product.category}`} className="hover:text-gold transition-colors capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-white/80">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] xl:grid-cols-[1fr_580px] gap-8 lg:gap-14">
          {/* Gallery */}
          <div className="flex gap-4">
            <div className="hidden md:flex flex-col gap-3 w-20 flex-shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'aspect-[3/4] overflow-hidden border transition-all',
                    activeImage === i ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 relative bg-rich aspect-[3/4] md:aspect-auto md:min-h-[700px] overflow-hidden">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover md:h-[calc(100vh-140px)] md:sticky md:top-28"
              />
              {product.badge && (
                <span
                  className={cn(
                    'absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 font-semibold',
                    product.badge === 'NEW' ? 'bg-gold text-jet' : 'bg-white text-jet'
                  )}
                >
                  {product.badge}
                </span>
              )}
              <div className="md:hidden absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-colors',
                      activeImage === i ? 'bg-white' : 'bg-white/40'
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Product info */}
          <div className="lg:py-6 lg:sticky lg:top-28 lg:h-fit">
            <p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-2 capitalize">
              {product.category}
            </p>
            <h1 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight mb-3">
              {product.name}
            </h1>

            <p className="text-xl font-medium text-white mb-6 tabular-nums">
              {formatPrice(product.price)}
            </p>

            <p className="text-sm text-white/70 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-[0.25em] uppercase font-medium">
                  Color: <span className="text-white/60 font-normal normal-case tracking-normal ml-1">{selectedColor}</span>
                </p>
              </div>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      'w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all',
                      selectedColor === color.name
                        ? 'border-gold scale-110'
                        : 'border-white/20 hover:border-white/50'
                    )}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <Check size={14} className={color.name === 'Black' || color.hex === '#080808' || color.hex === '#36454F' || color.hex === '#556B2F' ? 'text-gold' : 'text-jet'} strokeWidth={3} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] tracking-[0.25em] uppercase font-medium">
                  Size
                </p>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-[10px] tracking-[0.2em] uppercase text-white/60 hover:text-gold transition-colors underline underline-offset-2"
                >
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setError('');
                    }}
                    className={cn(
                      'h-11 border text-sm font-medium transition-all',
                      selectedSize === size
                        ? 'border-gold bg-gold/10 text-gold'
                        : 'border-white/20 text-white/80 hover:border-white/60'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 mb-4">{error}</p>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex gap-3 mb-4 mt-6">
              <div className="flex items-center border border-white/20">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-12 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} strokeWidth={2} />
                </button>
                <span className="w-10 text-center text-sm tabular-nums">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-12 flex items-center justify-center text-white/70 hover:text-gold transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} strokeWidth={2} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={cn(
                  'flex-1 h-12 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all',
                  added ? 'bg-gold text-jet' : 'bg-white text-jet hover:bg-gold'
                )}
              >
                {added ? '✓ Added to Bag' : 'Add to Bag'}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={cn(
                  'w-12 h-12 border flex items-center justify-center transition-all',
                  isWishlisted
                    ? 'border-gold text-gold bg-gold/10'
                    : 'border-white/20 text-white/70 hover:border-gold hover:text-gold'
                )}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={17} strokeWidth={1.5} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Buy now */}
            <button
              onClick={() => {
                handleAddToCart();
                if (selectedSize && selectedColor) {
                  setTimeout(() => router.push('/checkout'), 300);
                }
              }}
              className="w-full h-12 border border-white/30 text-[10px] tracking-[0.25em] uppercase font-semibold text-white hover:bg-white hover:text-jet transition-all mb-8"
            >
              Buy Now
            </button>

            {/* Delivery info */}
            <div className="space-y-3 mb-8 border-t border-white/10 pt-6">
              <div className="flex items-start gap-3 text-xs text-white/70">
                <Truck size={16} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Free standard shipping on orders over $150. Express shipping available at checkout.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-white/70">
                <RotateCcw size={16} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Easy returns within 30 days of delivery. Items must be unworn with tags attached.</span>
              </div>
              <div className="flex items-start gap-3 text-xs text-white/70">
                <Shield size={16} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Secure checkout. All transactions are encrypted and protected.</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="border-t border-white/10">
              <AccordionItem
                id="details"
                title="Product Details"
                open={openAccordion === 'details'}
                onToggle={() => setOpenAccordion(openAccordion === 'details' ? null : 'details')}
              >
                <ul className="space-y-2 text-sm text-white/70 pt-2">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="text-gold mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>
              <AccordionItem
                id="shipping"
                title="Shipping & Returns"
                open={openAccordion === 'shipping'}
                onToggle={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
              >
                <div className="space-y-3 text-sm text-white/70 pt-2">
                  <p>Standard shipping: 5-7 business days (free over $150, $8 flat rate under).</p>
                  <p>Express shipping: 2-3 business days ($15 flat rate).</p>
                  <p>Returns accepted within 30 days. Items must be unworn, unwashed, with original tags.</p>
                  <Link href="/shipping-returns" className="text-gold text-xs tracking-wider uppercase hover:underline">
                    Learn more →
                  </Link>
                </div>
              </AccordionItem>
              <AccordionItem
                id="care"
                title="Care Instructions"
                open={openAccordion === 'care'}
                onToggle={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
              >
                <ul className="space-y-2 text-sm text-white/70 pt-2">
                  <li>• Machine wash cold with like colors</li>
                  <li>• Tumble dry low or hang dry for best results</li>
                  <li>• Do not bleach</li>
                  <li>• Iron on low heat if needed, avoid printed areas</li>
                  <li>• Wash inside out to preserve print and fabric</li>
                </ul>
              </AccordionItem>
            </div>
          </div>
        </div>

        {/* Complete the look / You may also like */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 md:mt-32">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">You May Also Like</p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Complete the Look</h2>
              </div>
              <Link href={`/${product.category}`} className="hidden md:inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white/70 hover:text-gold transition-colors">
                Shop All <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {youMayAlsoLike.length > 0 && (
          <section className="mt-20">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">Explore More</p>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                  <span style={{ fontFamily: "'Allura', cursive", fontWeight: 400 }} className="text-gold">you may</span>{' '}
                  also like
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {youMayAlsoLike.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {recentlyViewedProducts.length > 0 && (
          <section className="mt-20">
            <div className="mb-10">
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">Recently Viewed</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Your Recent Views</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {recentlyViewedProducts.map((p) => p && (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Brand block */}
        <section className="mt-24 bg-rich p-8 md:p-14 border border-gold/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Logo variant="horizontal" color="white-gold" className="mb-4" />
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Premium streetwear designed for everyday expression. Crafted with care. Built to last.
            </p>
          </div>
          <Link href="/about" className="btn-outline-gold px-8 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold flex-shrink-0">
            Discover the Brand
          </Link>
        </section>
      </div>

      <SizeGuideModal open={showSizeGuide} onClose={() => setShowSizeGuide(false)} />
    </div>
  );
}

function AccordionItem({
  id,
  title,
  open,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-white/10">
      <button
        id={id}
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-[11px] tracking-[0.2em] uppercase font-medium">{title}</span>
        {open ? <ChevronUp size={16} strokeWidth={1.5} /> : <ChevronDown size={16} strokeWidth={1.5} />}
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300 pb-5',
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pb-0'
        )}
      >
        {children}
      </div>
    </div>
  );
}
