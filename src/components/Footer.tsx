'use client';

import Link from 'next/link';
import { useState } from 'react';
import Logo from './Logo';

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-jet border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-gold/10">
          <div className="lg:col-span-5">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight">
              STAY CONNECTED
              <br />
              <span className="font-[family-name:var(--font-script)] text-gold font-normal text-4xl md:text-5xl" style={{ fontFamily: "'Allura', cursive" }}>
                with the latest drops.
              </span>
            </h3>
            <p className="text-sm text-white/60 mb-6 max-w-md leading-relaxed">
              Be first to discover new arrivals, exclusive collections, and the latest from Solid Racks.
            </p>
            <NewsletterForm />
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8 lg:pl-8">
            <div>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold mb-4">
                Shop
              </h4>
              <ul className="space-y-3">
                {['Men', 'Women', 'New Arrivals', 'Accessories', 'Best Sellers'].map((item) => (
                  <li key={item}>
                    <Link
                      href={
                        item === 'Best Sellers'
                          ? '/best-sellers'
                          : item === 'New Arrivals'
                          ? '/new-arrivals'
                          : `/${item.toLowerCase()}`
                      }
                      className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold mb-4">
                Customer Care
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'Contact', href: '/contact' },
                  { label: 'FAQs', href: '/faq' },
                  { label: 'Size Guide', href: '/size-guide' },
                  { label: 'Shipping', href: '/shipping-returns' },
                  { label: 'Returns', href: '/shipping-returns' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold mb-4">
                About
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/men" className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase">
                    Our Collections
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="text-xs tracking-wider text-white/60 hover:text-gold transition-colors uppercase">
                    Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] tracking-[0.25em] uppercase text-gold font-semibold mb-4">
                Follow Us
              </h4>
              <div className="flex items-center gap-4 mb-6">
                <a href="#" aria-label="Instagram" className="text-white/60 hover:text-gold transition-colors">
                  <InstagramIcon size={18} />
                </a>
                <a href="#" aria-label="TikTok" className="text-white/60 hover:text-gold transition-colors">
                  <TikTokIcon size={18} />
                </a>
                <a href="#" aria-label="Facebook" className="text-white/60 hover:text-gold transition-colors">
                  <FacebookIcon size={18} />
                </a>
              </div>
              <div>
                <Logo variant="stacked" color="white-gold" className="scale-75 origin-left" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 text-center md:text-left">
            © {new Date().getFullYear()} Solid Racks. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-white/40">
            SOLID <span style={{ fontFamily: "'Allura', cursive", fontSize: '0.95rem' }} className="text-gold/80 normal-case tracking-normal">Racks</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <div className="flex border-b border-white/20 focus-within:border-gold transition-colors">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 bg-transparent py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
        />
        <button
          type="submit"
          className="px-4 text-[10px] tracking-[0.25em] uppercase text-gold hover:text-white transition-colors font-semibold"
        >
          {submitted ? '✓ Joined' : 'Join'}
        </button>
      </div>
      {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
      {submitted && !error && (
        <p className="text-xs text-gold mt-2 animate-fade-in">
          Welcome to the list. Check your inbox for confirmation.
        </p>
      )}
    </form>
  );
}
