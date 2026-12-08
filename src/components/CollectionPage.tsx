'use client';

import { useEffect, useState, useMemo } from 'react';
import { Filter, X, ChevronDown, ArrowLeftRight } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';

interface CollectionPageProps {
  title: string;
  subtitle: string;
  description: string;
  bannerImage: string;
  products: Product[];
  showBadges?: boolean;
}

type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'best-selling';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'best-selling', label: 'Best Selling' },
];

export default function CollectionPage({
  title,
  subtitle,
  description,
  bannerImage,
  products,
}: CollectionPageProps) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sort, setSort] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allSizes = useMemo(() => {
    const sizes = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => sizes.add(s)));
    return Array.from(sizes).sort();
  }, [products]);

  const allColors = useMemo(() => {
    const seen = new Set<string>();
    const colors: { name: string; hex: string }[] = [];
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (!seen.has(c.name)) {
          seen.add(c.name);
          colors.push(c);
        }
      });
    });
    return colors;
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Price filter
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Size filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }

    // Color filter
    if (selectedColors.length > 0) {
      result = result.filter((p) => p.colors.some((c) => selectedColors.includes(c.name)));
    }

    // Sort
    switch (sort) {
      case 'newest':
        result = result.filter((p) => p.isNewArrival).concat(result.filter((p) => !p.isNewArrival));
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'best-selling':
        result = result.filter((p) => p.isBestSeller).concat(result.filter((p) => !p.isBestSeller));
        break;
      default:
        break;
    }

    return result;
  }, [products, priceRange, selectedSizes, selectedColors, sort]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 200]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSort('featured');
  };

  const activeFilterCount = selectedSizes.length + selectedColors.length + (priceRange[0] > 0 || priceRange[1] < 200 ? 1 : 0);

  return (
    <div className="pt-0">
      {/* Banner */}
      <section className="relative h-[50vh] min-h-[360px] md:h-[60vh] md:min-h-[460px]">
        <img
          src={bannerImage}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
        <div className="absolute inset-0 flex items-end pb-12 md:pb-20">
          <div className="max-w-[1800px] w-full mx-auto px-6 md:px-12 lg:px-16">
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">
              {subtitle}
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="mt-4 text-sm md:text-base text-white/70 max-w-xl leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-0 z-30 bg-jet/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1800px] mx-auto px-5 md:px-12 lg:px-16 py-4 flex items-center justify-between gap-4">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-white/80"
          >
            <Filter size={15} strokeWidth={1.5} />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-gold text-jet text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
          <p className="hidden lg:block text-xs tracking-[0.15em] uppercase text-white/60">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </p>
          <p className="lg:hidden text-xs text-white/60">
            {filteredProducts.length} items
          </p>

          <div className="relative">
            <button
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
              className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-white/80 hover:text-gold transition-colors"
            >
              <ArrowLeftRight size={14} strokeWidth={1.5} />
              Sort: {sortOptions.find((o) => o.value === sort)?.label}
              <ChevronDown size={14} strokeWidth={1.5} className={cn('transition-transform', sortDropdownOpen && 'rotate-180')} />
            </button>
            {sortDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSortDropdownOpen(false)} />
                <div className="absolute right-0 top-full mt-2 w-56 bg-rich border border-gold/20 z-50 py-1 animate-fade-in">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSort(option.value);
                        setSortDropdownOpen(false);
                      }}
                      className={cn(
                        'w-full text-left px-4 py-2.5 text-xs tracking-wider uppercase transition-colors',
                        sort === option.value ? 'text-gold bg-white/5' : 'text-white/70 hover:text-gold hover:bg-white/5'
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-5 md:px-12 lg:px-16 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-12">
          {/* Desktop filter sidebar */}
          <aside className="hidden lg:block">
            <FilterSidebar
              allSizes={allSizes}
              allColors={allColors}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              toggleSize={toggleSize}
              toggleColor={toggleColor}
              clearFilters={clearFilters}
              activeFilterCount={activeFilterCount}
            />
          </aside>

          {/* Products grid */}
          <div>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-white/50 mb-4">No products match your filters.</p>
                <button
                  onClick={clearFilters}
                  className="btn-outline-gold px-6 py-3 text-[10px] tracking-[0.2em] uppercase"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={cn(
          'fixed inset-0 z-50 lg:hidden transition-opacity',
          mobileFilterOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="absolute inset-0 bg-black/70" onClick={() => setMobileFilterOpen(false)} />
        <div
          className={cn(
            'absolute top-0 right-0 bottom-0 w-full max-w-sm bg-jet border-l border-gold/10 overflow-y-auto transition-transform duration-400 ease-out',
            mobileFilterOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="flex items-center justify-between p-5 border-b border-gold/10 sticky top-0 bg-jet z-10">
            <h3 className="text-sm tracking-[0.2em] uppercase font-medium">Filters</h3>
            <button onClick={() => setMobileFilterOpen(false)} aria-label="Close filters">
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
          <div className="p-5">
            <FilterSidebar
              allSizes={allSizes}
              allColors={allColors}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              toggleSize={toggleSize}
              toggleColor={toggleColor}
              clearFilters={clearFilters}
              activeFilterCount={activeFilterCount}
              onMobile
            />
          </div>
          <div className="sticky bottom-0 p-5 border-t border-gold/10 bg-jet">
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full btn-gold py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
            >
              View {filteredProducts.length} Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterSidebar({
  allSizes,
  allColors,
  selectedSizes,
  selectedColors,
  priceRange,
  setPriceRange,
  toggleSize,
  toggleColor,
  clearFilters,
  activeFilterCount,
  onMobile = false,
}: {
  allSizes: string[];
  allColors: { name: string; hex: string }[];
  selectedSizes: string[];
  selectedColors: string[];
  priceRange: [number, number];
  setPriceRange: (r: [number, number]) => void;
  toggleSize: (s: string) => void;
  toggleColor: (c: string) => void;
  clearFilters: () => void;
  activeFilterCount: number;
  onMobile?: boolean;
}) {
  return (
    <div className={cn(!onMobile && 'sticky top-28')}>
      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="mb-6 text-[10px] tracking-[0.2em] uppercase text-gold hover:text-white transition-colors flex items-center gap-1.5"
        >
          <X size={12} /> Clear all filters
        </button>
      )}

      <FilterSection title="Price" defaultOpen>
        <div className="space-y-3">
          <div className="flex gap-2 items-center">
            <span className="text-xs text-white/60 w-10">${priceRange[0]}</span>
            <input
              type="range"
              min={0}
              max={200}
              step={10}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="flex-1 accent-gold"
            />
            <span className="text-xs text-white/60 w-10 text-right">${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Size" defaultOpen>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={cn(
                'min-w-10 h-9 px-2.5 border text-xs transition-colors',
                selectedSizes.includes(size)
                  ? 'border-gold text-gold bg-gold/10'
                  : 'border-white/20 text-white/70 hover:border-white/50'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color" defaultOpen>
        <div className="flex flex-wrap gap-3">
          {allColors.map((color) => (
            <button
              key={color.name}
              onClick={() => toggleColor(color.name)}
              className="flex flex-col items-center gap-1.5 group"
              title={color.name}
            >
              <span
                className={cn(
                  'w-7 h-7 rounded-full border-2 transition-all',
                  selectedColors.includes(color.name)
                    ? 'border-gold scale-110'
                    : 'border-white/20 group-hover:border-white/60'
                )}
                style={{ backgroundColor: color.hex }}
              />
              <span className="text-[9px] text-white/50 uppercase tracking-wider">
                {color.name.slice(0, 5)}
              </span>
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/5 py-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-[10px] tracking-[0.25em] uppercase font-semibold mb-4"
      >
        {title}
        <ChevronDown
          size={14}
          strokeWidth={1.5}
          className={cn('transition-transform', open && 'rotate-180')}
        />
      </button>
      <div className={cn('overflow-hidden transition-all duration-300', open ? 'max-h-96' : 'max-h-0')}>
        {children}
      </div>
    </div>
  );
}


