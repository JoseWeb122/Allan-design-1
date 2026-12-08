'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Mail, MessageSquare, HelpCircle, Send, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Valid email required';
    if (!form.subject.trim()) newErrors.subject = 'Please enter a subject';
    if (!form.message.trim() || form.message.length < 10) newErrors.message = 'Please enter a message (min 10 characters)';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <div className="text-center mb-14">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">CONTACT US</h1>
          <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
            Questions about sizing, orders, or our collections? We're here to help.
            Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10">
          {/* Links side */}
          <aside className="space-y-5">
            <div className="bg-rich border border-white/10 p-5">
              <div className="flex items-start gap-3">
                <HelpCircle size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-semibold mb-1">FAQs</h3>
                  <p className="text-xs text-white/60 mb-3">Find quick answers to common questions.</p>
                  <Link href="/faq" className="text-[10px] tracking-[0.2em] uppercase text-gold hover:underline">
                    View FAQs →
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-rich border border-white/10 p-5">
              <div className="flex items-start gap-3">
                <MessageSquare size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-semibold mb-1">Size Guide</h3>
                  <p className="text-xs text-white/60 mb-3">Not sure about fit? Check our size guide.</p>
                  <Link href="/size-guide" className="text-[10px] tracking-[0.2em] uppercase text-gold hover:underline">
                    Size Guide →
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-rich border border-white/10 p-5">
              <div className="flex items-start gap-3">
                <Mail size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-xs tracking-[0.2em] uppercase font-semibold mb-1">Shipping & Returns</h3>
                  <p className="text-xs text-white/60 mb-3">Learn about our shipping and return policies.</p>
                  <Link href="/shipping-returns" className="text-[10px] tracking-[0.2em] uppercase text-gold hover:underline">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="bg-rich border border-white/10 p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-gold/20 border border-gold flex items-center justify-center mx-auto mb-6">
                  <Check size={28} className="text-gold" strokeWidth={2} />
                </div>
                <h2 className="text-2xl font-bold mb-3">Message Sent</h2>
                <p className="text-white/60 max-w-sm mx-auto leading-relaxed">
                  Thanks for reaching out. This is a demo, so no message was actually sent, but in a real implementation our team would get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-lg tracking-[0.15em] uppercase font-semibold mb-2">Send a Message</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} error={errors.name} />
                  <Input label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email} />
                </div>
                <Input label="Subject" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} error={errors.subject} />
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className={cn(
                      'w-full bg-jet border px-4 py-3 text-sm text-white focus:outline-none resize-none',
                      errors.message ? 'border-red-500/60' : 'border-white/20 focus:border-gold'
                    )}
                    placeholder="How can we help?"
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
                </div>
                <button type="submit" className="btn-gold w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold">
                  <Send size={13} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, error, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; error?: string; type?: string }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full bg-jet border px-4 py-3 text-sm text-white focus:outline-none',
          error ? 'border-red-500/60' : 'border-white/20 focus:border-gold'
        )}
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}
