'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Star } from 'lucide-react';
import Logo from '@/components/Logo';
import ProductCard from '@/components/ProductCard';
import { products, getBestSellers } from '@/data/products';
import { cn } from '@/lib/utils';

const collectionCards = [
  {
    title: 'MEN',
    text: 'Everyday essentials with an urban edge.',
    cta: 'Shop Men',
    href: '/men',
    image: '/images/men-collection.jpg',
  },
  {
    title: 'WOMEN',
    text: 'Modern silhouettes. Effortless expression.',
    cta: 'Shop Women',
    href: '/women',
    image: '/images/women-collection.jpg',
  },
  {
    title: 'ACCESSORIES',
    text: 'Finish your look with the right details.',
    cta: 'Shop Accessories',
    href: '/accessories',
    image: '/images/accessories-collection.jpg',
  },
  {
    title: 'NEW ARRIVALS',
    text: 'Fresh pieces. New energy.',
    cta: 'Explore New Arrivals',
    href: '/new-arrivals',
    image: '/images/new-arrivals.jpg',
  },
];

const reviews = [
  {
    rating: 5,
    text: 'The quality is insane. Heavyweight fleece that actually holds up after washes. Fits exactly how I wanted — oversized, but not sloppy. Solid Racks is my new go-to.',
    name: 'Marcus',
    product: 'SR Signature Oversized Hoodie',
  },
  {
    rating: 5,
    text: 'Obsessed with the cropped hoodie. The fit is perfect, the fabric is premium, and the gold details are so subtle and luxe. It feels way more expensive than it is.',
    name: 'Jasmine',
    product: 'SR Signature Cropped Hoodie',
  },
  {
    rating: 5,
    text: 'Copped the cargo pants and the heavyweight tee. Both pieces fit perfectly and the quality is on another level. Shipping was quick too. Will definitely be back.',
    name: 'Devon',
    product: 'Street Culture Cargo Pants',
  },
];

export default function HomePage() {
  const bestSellers = getBestSellers().slice(0, 6);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Solid Racks campaign"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16 pt-24">
          <div className="max-w-2xl lg:max-w-3xl">
            <p className="text-[10px] md:text-xs tracking-[0.35em] uppercase text-gold mb-6 animate-fade-in-up opacity-0">
              The New Urban Standard
            </p>
            <h1 className="font-bold tracking-tight leading-[0.9] text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] animate-fade-in-up opacity-0 delay-100">
              OWN YOUR
              <br />
              <span className="relative inline-block">
                <span style={{ fontFamily: "'Allura', cursive", fontWeight: 400 }} className="text-gold">
                  everyday
                </span>
                <span className="text-gold text-3xl md:text-5xl ml-3 align-super">.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-md text-sm md:text-base text-white/70 leading-relaxed animate-fade-in-up opacity-0 delay-300">
              Streetwear made for your movement. Discover modern essentials,
              bold silhouettes, and everyday pieces that define your own style.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up opacity-0 delay-400">
              <Link
                href="/men"
                className="btn-gold px-8 py-4 text-[10px] md:text-xs tracking-[0.25em] uppercase font-semibold text-center"
              >
                Shop the Collection
              </Link>
              <Link
                href="/new-arrivals"
                className="btn-outline-white px-8 py-4 text-[10px] md:text-xs tracking-[0.25em] uppercase font-medium text-center"
              >
                Explore New Arrivals
              </Link>
            </div>
          </div>

          <div className="absolute bottom-8 left-6 md:left-12 lg:left-16 flex items-center gap-4 animate-fade-in-up opacity-0 delay-700">
            <div className="w-12 h-px bg-gold/60" />
            <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/60">
              Solid Racks — Est. Your Style
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-6 md:right-12 z-10">
          <div className="animate-scroll-bounce text-gold/80">
            <ArrowDown size={20} strokeWidth={1.25} />
          </div>
        </div>
      </section>

      {/* BRAND INTRO */}
      <section className="py-24 md:py-32 lg:py-40 bg-jet">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center reveal">
          <div className="order-2 lg:order-1">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
              Welcome to Solid Racks
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1] mb-8">
              MORE THAN
              <br />
              A LOOK. IT'S
              <br />
              YOUR{' '}
              <span style={{ fontFamily: "'Allura', cursive", fontWeight: 400 }} className="text-gold">
                expression
              </span>
              .
            </h2>
            <p className="text-white/60 max-w-lg leading-relaxed mb-8">
              Built around modern urban fashion, Solid Racks brings together everyday
              streetwear and contemporary essentials for men and women. Find your fit,
              express your style, and make every look your own.
            </p>
            <Link
              href="/men"
              className="inline-flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-white gold-underline active pb-1 group"
            >
              Discover Our Collection
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="order-1 lg:order-2 relative aspect-[4/5] overflow-hidden img-zoom">
            <img
              src="/images/brand-story.jpg"
              alt="Solid Racks brand"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* SHOP BY COLLECTION */}
      <section className="py-20 md:py-28 bg-rich">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="text-center mb-14 md:mb-20 reveal">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              FIND YOUR FIT
              <span className="text-gold text-3xl md:text-4xl">.</span>
            </h2>
            <p className="text-sm text-white/60 max-w-md mx-auto" style={{ fontFamily: "'Allura', cursive", fontSize: '1.75rem' }}>
              Different expressions. One solid identity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {collectionCards.map((card, i) => (
              <Link
                key={card.title}
                href={card.href}
                className={cn(
                  'group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden reveal',
                  i === 0 && 'md:aspect-auto md:row-span-2'
                )}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold/90 mb-2">
                    Collection
                  </p>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-white/70 mb-6 max-w-xs">{card.text}</p>
                  <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white border-b border-gold pb-1 group-hover:text-gold group-hover:border-gold transition-colors">
                    {card.cta}
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="py-20 md:py-28 bg-jet">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16 reveal">
          <div className="flex items-end justify-between mb-12 md:mb-16">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">
                Customer Favorites
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                THE SOLID SELECTION
              </h2>
            </div>
            <Link
              href="/best-sellers"
              className="hidden sm:inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white/70 hover:text-gold transition-colors"
            >
              View All <ArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/best-sellers"
              className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-gold"
            >
              View All Best Sellers <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY - black background, cinematic */}
      <section className="relative py-28 md:py-40 bg-jet overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/brand-story.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center reveal">
          <Logo variant="stacked" color="white-gold" className="mx-auto mb-10 scale-75 md:scale-100" />
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8">
            YOUR STYLE.
            <br />
            YOUR{' '}
            <span style={{ fontFamily: "'Allura', cursive", fontWeight: 400 }} className="text-gold">
              statement
            </span>
            .
          </h2>
          <div className="max-w-2xl mx-auto space-y-5 text-white/70 leading-relaxed">
            <p>Fashion is more than what you put on. It's how you show up.</p>
            <p>
              Solid Racks is about embracing your individuality through modern streetwear,
              everyday essentials, and urban-inspired fashion.
            </p>
            <p className="text-white font-medium pt-2">
              Keep it classic. Make it bold. Make it yours.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-3 mt-10 btn-outline-gold px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
          >
            Explore Solid Racks <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* CAMPAIGN BANNER */}
      <section className="relative h-[70vh] min-h-[500px] md:h-[80vh] overflow-hidden">
        <img
          src="/images/campaign.jpg"
          alt="Not made to blend in"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center justify-center px-6 text-center reveal">
          <div className="max-w-3xl">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6">
              The Latest Drop
            </p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
              NOT MADE
              <br />
              TO BLEND IN
              <span className="text-gold">.</span>
            </h2>
            <p className="text-white/70 max-w-lg mx-auto mb-10 leading-relaxed">
              Discover the pieces that bring your everyday style to life.
            </p>
            <Link
              href="/new-arrivals"
              className="btn-gold inline-flex items-center gap-3 px-10 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
            >
              Shop the Latest Drop <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 md:py-32 bg-jet">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="text-center mb-16 reveal">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">
              Community Voices
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              THE SOLID RACKS EXPERIENCE
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                className="bg-rich border border-white/5 p-8 reveal hover:border-gold/20 transition-colors"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-0.5 mb-5">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed text-sm mb-6 min-h-[7rem]">
                  "{review.text}"
                </p>
                <div className="border-t border-white/5 pt-4">
                  <p className="text-xs tracking-wider uppercase text-white font-medium">
                    {review.name}
                  </p>
                  <p className="text-[10px] tracking-wider uppercase text-gold/70 mt-1">
                    {review.product}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="relative py-24 md:py-32 bg-rich border-t border-gold/10">
        <div className="max-w-3xl mx-auto px-6 md:px-8 text-center reveal">
          <Logo variant="stacked" color="white-gold" className="mx-auto mb-10 scale-75 md:scale-100" />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            GET IN ON THE
            <br />
            <span style={{ fontFamily: "'Allura', cursive", fontWeight: 400 }} className="text-gold">
              next drop
            </span>
            .
          </h2>
          <p className="text-white/60 max-w-md mx-auto mb-10 leading-relaxed">
            Be first to discover new arrivals, exclusive collections, and the latest
            from Solid Racks.
          </p>
          <NewsletterInline />
        </div>
      </section>
    </div>
  );
}

function NewsletterInline() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="flex border-b border-white/20 focus-within:border-gold transition-colors">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="flex-1 bg-transparent py-4 text-center text-white placeholder:text-white/40 focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="btn-gold w-full mt-6 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
      >
        {submitted ? '✓ Welcome to Solid Racks' : 'Join the List'}
      </button>
      {error && <p className="text-xs text-red-400 mt-3">{error}</p>}
      {submitted && !error && (
        <p className="text-xs text-gold mt-3 animate-fade-in">
          You're on the list. Watch for our next drop.
        </p>
      )}
    </form>
  );
}


