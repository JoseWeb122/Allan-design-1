'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Truck, RotateCcw, Clock, Globe, CreditCard, Package } from 'lucide-react';

const policies = [
  {
    icon: Truck,
    title: 'Shipping Options',
    body: [
      'Standard Shipping (5-7 business days): $8 flat rate, free for orders over $150.',
      'Express Shipping (2-3 business days): $15 flat rate.',
      'Overnight Shipping (1 business day): $30 flat rate (order before 2pm EST).',
    ],
  },
  {
    icon: Globe,
    title: 'International Shipping',
    body: [
      'We ship to over 40 countries worldwide.',
      'International rates are calculated at checkout based on destination and weight.',
      'Delivery times vary: typically 7-14 business days for standard international.',
      'Customs duties, taxes, and fees are the responsibility of the customer.',
    ],
  },
  {
    icon: Clock,
    title: 'Processing Time',
    body: [
      'Orders are processed within 1-2 business days (Monday-Friday, excluding holidays).',
      'Orders placed after 2pm EST begin processing the next business day.',
      'Orders placed over weekends or holidays are processed the following business day.',
      'Tracking information is sent via email once your order ships.',
    ],
  },
  {
    icon: RotateCcw,
    title: 'Return Policy',
    body: [
      'Returns are accepted within 30 days of delivery.',
      'Items must be unworn, unwashed, and in original condition with all tags attached.',
      'Underwear, socks, and final sale items are not eligible for return.',
      'Original shipping costs are non-refundable.',
    ],
  },
  {
    icon: Package,
    title: 'How to Return',
    body: [
      'Contact our customer care team with your order number to request a return.',
      'We will provide a prepaid return label for eligible domestic returns.',
      'Pack items in original packaging or a secure alternative.',
      'Drop off at the designated shipping location.',
      'Refunds are processed within 5-7 business days of receiving your return.',
    ],
  },
  {
    icon: CreditCard,
    title: 'Refunds',
    body: [
      'Refunds are issued to the original payment method used at checkout.',
      'You will receive a confirmation email once your return has been processed.',
      'Please allow 1-2 billing cycles for the refund to appear on your statement.',
      'Sale items are eligible for exchange or store credit only.',
    ],
  },
];

export default function ShippingReturnsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Customer Care</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">SHIPPING & RETURNS</h1>
          <p className="text-sm text-white/60 max-w-lg mx-auto leading-relaxed">
            Everything you need to know about shipping, delivery, and returns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {policies.map((policy) => (
            <div key={policy.title} className="bg-rich border border-white/10 p-6">
              <policy.icon size={22} strokeWidth={1.5} className="text-gold mb-4" />
              <h2 className="text-sm tracking-[0.15em] uppercase font-semibold mb-4">{policy.title}</h2>
              <ul className="space-y-2.5">
                {policy.body.map((item) => (
                  <li key={item} className="text-sm text-white/60 leading-relaxed flex gap-2">
                    <span className="text-gold mt-1.5 w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gold/10 border border-gold/20 p-6 text-center">
          <h3 className="text-sm tracking-[0.15em] uppercase font-semibold text-gold mb-3">
            Still Have Questions?
          </h3>
          <p className="text-sm text-white/70 mb-5">
            Our customer care team is here to help. Reach out and we'll get back to you as soon as possible.
          </p>
          <Link
            href="/contact"
            className="btn-gold inline-flex px-8 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
