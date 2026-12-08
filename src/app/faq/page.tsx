'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    category: 'Orders & Shipping',
    items: [
      { q: 'How long does shipping take?', a: 'Standard shipping typically takes 5-7 business days within the US. Express shipping is 2-3 business days. International shipping times vary by destination. Orders over $150 qualify for free standard shipping.' },
      { q: 'Do you ship internationally?', a: 'Yes, we ship to select international destinations. Shipping rates and delivery times will be calculated at checkout based on your location.' },
      { q: 'How can I track my order?', a: 'Once your order ships, you\'ll receive an email with tracking information. You can also view your order status by signing into your account and visiting the Order History section.' },
      { q: 'Can I modify or cancel my order?', a: 'Orders can be modified or cancelled within 2 hours of placement if they haven\'t entered fulfillment. Contact us immediately if you need to make changes.' },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      { q: 'What is your return policy?', a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, with all original tags attached. Underwear and socks are final sale for hygiene reasons.' },
      { q: 'How do I start a return?', a: 'Contact our customer care team with your order number to initiate a return. We\'ll provide a prepaid return label for domestic orders. Returns are processed within 5-7 business days of receipt.' },
      { q: 'Can I exchange for a different size or color?', a: 'Yes — simply note the exchange on your return request, or return the original item for a refund and place a new order for the desired size or color to ensure availability.' },
      { q: 'Who covers return shipping?', a: 'Return shipping is free for domestic orders over $75. For international returns or items returned outside the 30-day window, return shipping is the customer\'s responsibility.' },
    ],
  },
  {
    category: 'Sizing & Fit',
    items: [
      { q: 'How do your pieces fit?', a: 'Most of our pieces are designed with a relaxed, oversized fit. Specific fit notes are included on each product page. If you prefer a more tailored look, we recommend sizing down from your usual size.' },
      { q: 'Where is the size guide?', a: 'You can find our comprehensive size guide here. Each product page also includes a direct link to the size guide and specific fit notes for that item.' },
      { q: 'Do sizes vary between men\'s and women\'s pieces?', a: 'Yes. Men\'s and women\'s collections have distinct size charts. Please refer to the specific size guide for the collection you are shopping, or contact us if you have questions about a specific item.' },
    ],
  },
  {
    category: 'Product Care',
    items: [
      { q: 'How should I wash my Solid Racks pieces?', a: 'To prolong the life of your pieces, we recommend machine washing cold with like colors, tumble drying low or hang drying, and avoiding bleach and ironing over prints or embroidery. Specific care instructions are printed on each garment.' },
      { q: 'Will items shrink?', a: 'Our heavyweight fleece items may shrink approximately 2-3% after the first wash, which is typical for premium cotton. Wash cold and hang dry to minimize shrinkage.' },
    ],
  },
];

export default function FAQPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [openIndex, setOpenIndex] = useState<{ cat: number; idx: number } | null>({ cat: 0, idx: 0 });

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Customer Care</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">FREQUENTLY ASKED</h1>
          <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            Can't find what you're looking for?{' '}
            <Link href="/contact" className="text-gold hover:underline">Contact us</Link> — we're happy to help.
          </p>
        </div>

        <div className="space-y-10">
          {faqs.map((section, catIdx) => (
            <div key={section.category}>
              <h2 className="text-xs tracking-[0.25em] uppercase text-gold font-semibold mb-4 pb-3 border-b border-gold/20">
                {section.category}
              </h2>
              <div className="divide-y divide-white/5">
                {section.items.map((item, idx) => {
                  const isOpen = openIndex?.cat === catIdx && openIndex?.idx === idx;
                  return (
                    <div key={item.q}>
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : { cat: catIdx, idx })}
                        className="w-full flex items-center justify-between py-5 text-left"
                      >
                        <span className="text-sm font-medium pr-6">{item.q}</span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.5}
                          className={cn('flex-shrink-0 text-gold transition-transform', isOpen && 'rotate-180')}
                        />
                      </button>
                      <div
                        className={cn(
                          'overflow-hidden transition-all duration-300',
                          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
                        )}
                      >
                        <p className="text-sm text-white/60 leading-relaxed pr-10">{item.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
