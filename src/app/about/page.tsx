'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px]">
        <img
          src="/images/campaign.jpg"
          alt="Solid Racks"
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">About the Brand</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
              YOUR STYLE.
              <br />
              YOUR STATEMENT.
            </h1>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 md:py-28 bg-jet">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Logo variant="stacked" color="white-gold" className="mx-auto mb-10 scale-75" />
          <div className="space-y-6 text-white/70 leading-relaxed">
            <p className="text-lg text-white/80 leading-relaxed">
              Fashion is more than what you put on. It's how you show up.
            </p>
            <p>
              Solid Racks is built around modern urban fashion and the belief that what you wear should be an extension of who you are. We create everyday essentials and statement pieces for those who want to stand out—not through loud logos or flashy trends, but through silhouette, quality, and confident self-expression.
            </p>
            <p>
              Our collections bring together heavyweight basics, oversized cuts, utility-inspired details, and premium fabrics — pieces built for everyday movement, designed for longevity, and rooted in contemporary street culture.
            </p>
            <p className="text-white font-medium pt-2">
              Keep it classic. Make it bold. Make it yours.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-rich">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3 text-center">What We Stand For</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-16">The Solid Standard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                num: '01',
                title: 'Premium Quality',
                desc: 'Heavyweight fabrics, reinforced construction, and materials that break in beautifully — not fall apart.',
              },
              {
                num: '02',
                title: 'Everyday Confidence',
                desc: 'Pieces that feel as good as they look. Cut for movement, designed for the way people actually dress.',
              },
              {
                num: '03',
                title: 'Self Expression',
                desc: "We don't dress you. We give you the tools to dress yourself. Your style is yours to define.",
              },
            ].map((v) => (
              <div key={v.num} className="border-t border-gold/20 pt-6">
                <p className="text-4xl font-bold text-gold/60 mb-4" style={{ fontFamily: "'Allura', cursive" }}>
                  {v.num}
                </p>
                <h3 className="text-lg font-semibold tracking-tight mb-3">{v.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections teaser */}
      <section className="py-20 md:py-28 bg-jet">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/men" className="group relative aspect-[3/4] overflow-hidden">
            <img src="/images/men-collection.jpg" alt="Men" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-3xl font-bold tracking-tight mb-2">MEN</h3>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white border-b border-gold pb-1 group-hover:text-gold transition-colors">
                Shop Collection <ArrowRight size={13} />
              </span>
            </div>
          </Link>
          <Link href="/women" className="group relative aspect-[3/4] overflow-hidden">
            <img src="/images/women-collection.jpg" alt="Women" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-3xl font-bold tracking-tight mb-2">WOMEN</h3>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white border-b border-gold pb-1 group-hover:text-gold transition-colors">
                Shop Collection <ArrowRight size={13} />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
