'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, User, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'MEN', href: '/men' },
  { label: 'WOMEN', href: '/women' },
  { label: 'NEW ARRIVALS', href: '/new-arrivals' },
  { label: 'ACCESSORIES', href: '/accessories' },
];

const megaMenus: Record<string, { label: string; href: string }[]> = {
  MEN: [
    { label: 'Hoodies & Sweatshirts', href: '/men' },
    { label: 'T-Shirts', href: '/men' },
    { label: 'Cargo Pants', href: '/men' },
    { label: 'Jackets', href: '/men' },
    { label: 'Shop All Men', href: '/men' },
  ],
  WOMEN: [
    { label: 'Hoodies & Sweatshirts', href: '/women' },
    { label: 'T-Shirts', href: '/women' },
    { label: 'Sweatpants', href: '/women' },
    { label: 'Jackets', href: '/women' },
    { label: 'Shop All Women', href: '/women' },
  ],
  'NEW ARRIVALS': [
    { label: 'This Week', href: '/new-arrivals' },
    { label: 'Latest Drop', href: '/new-arrivals' },
    { label: 'Shop All New', href: '/new-arrivals' },
  ],
  ACCESSORIES: [
    { label: 'Caps & Beanies', href: '/accessories' },
    { label: 'Bags', href: '/accessories' },
    { label: 'Socks', href: '/accessories' },
    { label: 'Shop All Accessories', href: '/accessories' },
  ],
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { setIsCartOpen, setIsSearchOpen, cartCount, wishlistCount, isMobileMenuOpen, setIsMobileMenuOpen } = useStore();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveMenu(null);
  }, [pathname, setIsMobileMenuOpen]);

  const isHome = pathname === '/';

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled || !isHome
            ? 'header-scrolled'
            : 'bg-transparent'
        )}
      >
        <div className="hidden lg:block">
          <div className="max-w-[1800px] mx-auto px-8 xl:px-12">
            <div className="grid grid-cols-3 items-center h-24">
              {/* Left nav */}
              <nav className="flex items-center gap-8">
                {navItems.map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveMenu(item.label)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'gold-underline text-[11px] tracking-[0.2em] font-medium transition-colors py-2',
                        pathname === item.href ? 'text-gold active' : 'text-white/90 hover:text-white'
                      )}
                    >
                      {item.label}
                    </Link>
                  </div>
                ))}
              </nav>

              {/* Center logo */}
              <div className="flex justify-center">
                <Link href="/" aria-label="Solid Racks Home">
                  <Logo variant="horizontal" color="white-gold" />
                </Link>
              </div>

              {/* Right icons */}
              <div className="flex items-center justify-end gap-6">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="text-white/90 hover:text-gold transition-colors"
                  aria-label="Search"
                >
                  <Search size={19} strokeWidth={1.5} />
                </button>
                <Link
                  href="/account"
                  className="text-white/90 hover:text-gold transition-colors"
                  aria-label="Account"
                >
                  <User size={19} strokeWidth={1.5} />
                </Link>
                <Link
                  href="/wishlist"
                  className="relative text-white/90 hover:text-gold transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart size={19} strokeWidth={1.5} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-gold text-jet text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative text-white/90 hover:text-gold transition-colors"
                  aria-label="Shopping Bag"
                >
                  <ShoppingBag size={19} strokeWidth={1.5} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-gold text-jet text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mega menu */}
          <div
            className={cn(
              'absolute left-0 right-0 top-full transition-all duration-300 overflow-hidden',
              activeMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            )}
            onMouseEnter={() => activeMenu && setActiveMenu(activeMenu)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <div className="bg-rich border-t border-gold/10">
              <div className="max-w-[1800px] mx-auto px-8 xl:px-12 py-6">
                <div className="flex gap-8">
                  {activeMenu &&
                    megaMenus[activeMenu].map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="text-[11px] tracking-[0.15em] text-white/60 hover:text-gold transition-colors uppercase"
                      >
                        {item.label}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet header */}
        <div className="lg:hidden flex items-center justify-between h-20 px-5">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-white p-1"
            aria-label="Menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>

          <Link href="/" aria-label="Solid Racks Home">
            <Logo variant="horizontal" color="white-gold" />
          </Link>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-white"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-white"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gold text-jet text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[60] lg:hidden transition-all duration-400',
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-black/70"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={cn(
            'absolute top-0 left-0 bottom-0 w-[85%] max-w-sm bg-jet border-r border-gold/10 transition-transform duration-500 ease-out flex flex-col',
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-gold/10">
            <Logo variant="horizontal" color="white-gold" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white p-1"
              aria-label="Close menu"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-6">
            <MobileNavItem
              label="MEN"
              items={megaMenus.MEN}
              onNavigate={() => setIsMobileMenuOpen(false)}
            />
            <MobileNavItem
              label="WOMEN"
              items={megaMenus.WOMEN}
              onNavigate={() => setIsMobileMenuOpen(false)}
            />
            <MobileNavItem
              label="NEW ARRIVALS"
              items={megaMenus['NEW ARRIVALS']}
              onNavigate={() => setIsMobileMenuOpen(false)}
            />
            <MobileNavItem
              label="ACCESSORIES"
              items={megaMenus.ACCESSORIES}
              onNavigate={() => setIsMobileMenuOpen(false)}
            />
            <div className="mt-4 px-5 border-t border-gold/10 pt-6 space-y-5">
              <Link
                href="/wishlist"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between text-sm tracking-[0.15em] uppercase text-white/90 hover:text-gold transition-colors py-2"
              >
                <span className="flex items-center gap-3">
                  <Heart size={16} strokeWidth={1.5} /> Wishlist
                </span>
                {wishlistCount > 0 && (
                  <span className="text-gold text-xs">{wishlistCount}</span>
                )}
              </Link>
              <Link
                href="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 text-sm tracking-[0.15em] uppercase text-white/90 hover:text-gold transition-colors py-2"
              >
                <User size={16} strokeWidth={1.5} /> Account
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm tracking-[0.15em] uppercase text-white/90 hover:text-gold transition-colors py-2"
              >
                About
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-sm tracking-[0.15em] uppercase text-white/90 hover:text-gold transition-colors py-2"
              >
                Contact
              </Link>
            </div>
          </nav>
          <div className="p-5 border-t border-gold/10">
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/40 text-center">
              Solid Racks — Est. Your Style
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function MobileNavItem({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-[13px] tracking-[0.2em] uppercase text-white font-medium"
      >
        {label}
        <ChevronDown
          size={16}
          strokeWidth={1.5}
          className={cn('transition-transform duration-300', open && 'rotate-180')}
        />
      </button>
      <div
        className={cn(
          'overflow-hidden transition-all duration-300 bg-black/30',
          open ? 'max-h-60' : 'max-h-0'
        )}
      >
        <div className="px-5 py-2">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className="block py-2.5 pl-3 text-xs tracking-[0.1em] uppercase text-white/60 hover:text-gold transition-colors border-l border-gold/20"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
