'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight, ChevronLeft, Lock, Shield, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import Logo from '@/components/Logo';

type Step = 'contact' | 'shipping' | 'delivery' | 'payment' | 'review' | 'confirmation';

const steps: { id: Step; label: string }[] = [
  { id: 'contact', label: 'Contact' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'payment', label: 'Payment' },
  { id: 'review', label: 'Review' },
];

type FormData = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  country: string;
  state: string;
  zip: string;
  deliveryMethod: 'standard' | 'express';
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
  sameAsBilling: boolean;
  newsletter: boolean;
};

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useStore();
  const [currentStep, setCurrentStep] = useState<Step>('contact');
  const [orderNumber, setOrderNumber] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [form, setForm] = useState<FormData>({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    country: 'United States',
    state: '',
    zip: '',
    deliveryMethod: 'standard',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    sameAsBilling: true,
    newsletter: false,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentStep]);

  const shippingCost = form.deliveryMethod === 'express' ? 15 : cartTotal >= 150 ? 0 : 8;
  const tax = Math.round(cartTotal * 0.08 * 100) / 100;
  const total = cartTotal + shippingCost + tax;

  const updateField = (key: keyof FormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateStep = (step: Step): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (step === 'contact') {
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Valid email required';
    }
    if (step === 'shipping') {
      if (!form.firstName.trim()) newErrors.firstName = 'Required';
      if (!form.lastName.trim()) newErrors.lastName = 'Required';
      if (!form.address.trim()) newErrors.address = 'Required';
      if (!form.city.trim()) newErrors.city = 'Required';
      if (!form.state.trim()) newErrors.state = 'Required';
      if (!form.zip.trim()) newErrors.zip = 'Required';
      if (!form.phone.trim()) newErrors.phone = 'Required';
    }
    if (step === 'payment') {
      if (!form.cardName.trim()) newErrors.cardName = 'Required';
      if (!form.cardNumber.trim() || form.cardNumber.replace(/\s/g, '').length < 12) newErrors.cardNumber = 'Valid card required';
      if (!form.expiry.trim() || !/^\d{2}\/\d{2}$/.test(form.expiry)) newErrors.expiry = 'MM/YY format';
      if (!form.cvv.trim() || form.cvv.length < 3) newErrors.cvv = '3-4 digits';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;
    const idx = steps.findIndex((s) => s.id === currentStep);
    if (idx < steps.length - 1) {
      setCurrentStep(steps[idx + 1].id);
    }
  };

  const handleBack = () => {
    const idx = steps.findIndex((s) => s.id === currentStep);
    if (idx > 0) setCurrentStep(steps[idx - 1].id);
  };

  const handlePlaceOrder = () => {
    if (!validateStep('payment')) return;
    const newOrder = 'SR' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(newOrder);
    clearCart();
    setCurrentStep('confirmation');
    window.scrollTo(0, 0);
  };

  // Empty cart redirect
  if (cart.length === 0 && currentStep !== 'confirmation') {
    return (
      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-lg mx-auto px-5 text-center">
          <h1 className="text-3xl font-bold mb-4">Your bag is empty</h1>
          <p className="text-white/60 mb-8">Add items to your bag before proceeding to checkout.</p>
          <Link href="/men" className="btn-gold inline-flex px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-semibold">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  if (currentStep === 'confirmation') {
    return (
      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-xl mx-auto px-5 text-center">
          <div className="w-20 h-20 rounded-full bg-gold/20 border border-gold flex items-center justify-center mx-auto mb-8 animate-scale-in">
            <CheckCircle2 size={40} className="text-gold" strokeWidth={1.5} />
          </div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Order Confirmed</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Thank you.</h1>
          <p className="text-white/70 mb-6 leading-relaxed">
            Your order has been placed successfully. A confirmation email will be sent to{' '}
            <span className="text-white font-medium">{form.email}</span>.
          </p>
          <div className="bg-rich border border-gold/20 p-6 mb-8 text-left">
            <p className="text-[10px] tracking-[0.25em] uppercase text-gold mb-2">Order Number</p>
            <p className="text-2xl font-bold tabular-nums">{orderNumber}</p>
          </div>
          <div className="bg-rich border border-white/10 p-6 mb-8 text-left text-sm space-y-2">
            <p className="text-[10px] tracking-[0.25em] uppercase text-gold/80 mb-3">Demo Notice</p>
            <p className="text-white/60 leading-relaxed text-xs">
              This is a frontend demonstration. No payment was processed, no account was created, and no email will be sent.
              Solid Racks is a conceptual brand and this store is for demonstration purposes only.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-gold px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-semibold">
              Back to Homepage
            </Link>
            <Link href="/men" className="btn-outline-white px-8 py-3.5 text-[10px] tracking-[0.2em] uppercase font-medium">
              Continue Shopping
            </Link>
          </div>
          <div className="mt-12">
            <Logo variant="stacked" color="white-gold" className="mx-auto scale-75" />
          </div>
        </div>
      </div>
    );
  }

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">Checkout</h1>
          {/* Progress bar */}
          <div className="max-w-md mx-auto flex items-center justify-between relative">
            <div className="absolute left-5 right-5 top-3 h-px bg-white/10" />
            <div
              className="absolute left-5 top-3 h-px bg-gold transition-all duration-500"
              style={{ width: `calc(${(currentStepIndex / (steps.length - 1)) * 100}% - ${(currentStepIndex / (steps.length - 1)) * 40}px)` }}
            />
            {steps.map((step, i) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center">
                <div
                  className={cn(
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-bold transition-colors',
                    i < currentStepIndex
                      ? 'bg-gold border-gold text-jet'
                      : i === currentStepIndex
                      ? 'bg-gold border-gold text-jet'
                      : 'bg-jet border-white/30 text-white/50'
                  )}
                >
                  {i < currentStepIndex ? <Check size={12} strokeWidth={3} /> : i + 1}
                </div>
                <span className={cn(
                  'hidden sm:block text-[9px] tracking-[0.15em] uppercase mt-2',
                  i === currentStepIndex ? 'text-gold' : 'text-white/40'
                )}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
          {/* Form */}
          <div className="bg-rich border border-white/10 p-6 md:p-8">
            {currentStep === 'contact' && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="text-lg tracking-[0.15em] uppercase font-semibold mb-4">Contact Information</h2>
                <p className="text-xs text-white/60 mb-4">We'll use this email to send your order confirmation and updates.</p>
                <FormInput
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => updateField('email', v)}
                  error={errors.email}
                  placeholder="you@example.com"
                />
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.newsletter}
                    onChange={(e) => updateField('newsletter', e.target.checked)}
                    className="w-4 h-4 accent-gold"
                  />
                  <span className="text-xs text-white/70">Email me with news and offers from Solid Racks</span>
                </label>
              </div>
            )}

            {currentStep === 'shipping' && (
              <div className="space-y-5 animate-fade-in">
                <h2 className="text-lg tracking-[0.15em] uppercase font-semibold mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormInput label="First Name" value={form.firstName} onChange={(v) => updateField('firstName', v)} error={errors.firstName} />
                  <FormInput label="Last Name" value={form.lastName} onChange={(v) => updateField('lastName', v)} error={errors.lastName} />
                </div>
                <FormInput label="Phone" value={form.phone} onChange={(v) => updateField('phone', v)} error={errors.phone} placeholder="For delivery updates" />
                <FormInput label="Address" value={form.address} onChange={(v) => updateField('address', v)} error={errors.address} placeholder="Street address" />
                <FormInput label="Apartment, Suite (optional)" value={form.apartment} onChange={(v) => updateField('apartment', v)} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormInput label="City" value={form.city} onChange={(v) => updateField('city', v)} error={errors.city} />
                  <FormInput label="State / Region" value={form.state} onChange={(v) => updateField('state', v)} error={errors.state} />
                  <FormInput label="ZIP / Postal Code" value={form.zip} onChange={(v) => updateField('zip', v)} error={errors.zip} />
                </div>
                <div>
                  <label className="block text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">Country</label>
                  <select
                    value={form.country}
                    onChange={(e) => updateField('country', e.target.value)}
                    className="w-full bg-jet border border-white/20 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold"
                  >
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            )}

            {currentStep === 'delivery' && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="text-lg tracking-[0.15em] uppercase font-semibold mb-4">Delivery Method</h2>
                {[
                  { id: 'standard' as const, label: 'Standard Shipping', desc: '5-7 business days', price: cartTotal >= 150 ? 'FREE' : '$8' },
                  { id: 'express' as const, label: 'Express Shipping', desc: '2-3 business days', price: '$15' },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={cn(
                      'flex items-center justify-between border p-5 cursor-pointer transition-all',
                      form.deliveryMethod === opt.id ? 'border-gold bg-gold/5' : 'border-white/20 hover:border-white/40'
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                          form.deliveryMethod === opt.id ? 'border-gold' : 'border-white/40'
                        )}
                      >
                        {form.deliveryMethod === opt.id && <span className="w-2.5 h-2.5 rounded-full bg-gold" />}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{opt.label}</p>
                        <p className="text-xs text-white/50 mt-0.5">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium tabular-nums">{opt.price}</span>
                  </label>
                ))}
              </div>
            )}

            {currentStep === 'payment' && (
              <div className="space-y-5 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-lg tracking-[0.15em] uppercase font-semibold">Payment</h2>
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <Lock size={12} /> Secure Checkout
                  </div>
                </div>
                <div className="bg-gold/10 border border-gold/20 p-3 text-xs text-gold/90 leading-relaxed mb-4">
                  Demo mode: No actual payment will be processed. Use any card number format.
                </div>
                <FormInput label="Name on Card" value={form.cardName} onChange={(v) => updateField('cardName', v)} error={errors.cardName} />
                <FormInput
                  label="Card Number"
                  value={form.cardNumber}
                  onChange={(v) => updateField('cardNumber', v.replace(/[^\d ]/g, '').replace(/(\d{4})/g, '$1 ').trim().slice(0, 19))}
                  error={errors.cardNumber}
                  placeholder="1234 5678 9012 3456"
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormInput
                    label="Expiry (MM/YY)"
                    value={form.expiry}
                    onChange={(v) => {
                      const digits = v.replace(/\D/g, '').slice(0, 4);
                      updateField('expiry', digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits);
                    }}
                    error={errors.expiry}
                    placeholder="12/28"
                  />
                  <FormInput
                    label="CVV"
                    value={form.cvv}
                    onChange={(v) => updateField('cvv', v.replace(/\D/g, '').slice(0, 4))}
                    error={errors.cvv}
                    placeholder="123"
                  />
                </div>
              </div>
            )}

            {currentStep === 'review' && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-lg tracking-[0.15em] uppercase font-semibold mb-2">Review Your Order</h2>
                <div className="space-y-4">
                  <ReviewSection title="Contact" value={form.email} onEdit={() => setCurrentStep('contact')} />
                  <ReviewSection title="Ship to" value={`${form.firstName} ${form.lastName}, ${form.address}, ${form.city}, ${form.state} ${form.zip}`} onEdit={() => setCurrentStep('shipping')} />
                  <ReviewSection title="Delivery" value={`${form.deliveryMethod === 'express' ? 'Express (2-3 days)' : 'Standard (5-7 days)'} — ${shippingCost === 0 ? 'FREE' : shippingCost}`} onEdit={() => setCurrentStep('delivery')} />
                  <ReviewSection title="Payment" value={`Card ending in ${form.cardNumber.replace(/\s/g, '').slice(-4) || '****'}`} onEdit={() => setCurrentStep('payment')} />
                </div>
                <div className="border-t border-white/10 pt-5">
                  <h3 className="text-[10px] tracking-[0.2em] uppercase text-gold mb-3">Items in Your Bag</h3>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3">
                        <div className="w-14 h-16 bg-jet overflow-hidden flex-shrink-0">
                          <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm truncate">{item.product.name}</p>
                          <p className="text-xs text-white/50">{item.size} · {item.color} · Qty {item.quantity}</p>
                        </div>
                        <p className="text-sm tabular-nums">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex items-center justify-between gap-3 mt-8 pt-6 border-t border-white/10">
              {currentStepIndex > 0 ? (
                <button
                  onClick={handleBack}
                  className="flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-gold transition-colors"
                >
                  <ChevronLeft size={14} /> Back
                </button>
              ) : (
                <Link href="/cart" className="text-[10px] tracking-[0.2em] uppercase text-white/70 hover:text-gold transition-colors">
                  ← Back to Cart
                </Link>
              )}
              {currentStep === 'review' ? (
                <button
                  onClick={handlePlaceOrder}
                  className="btn-gold flex items-center gap-2 px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
                >
                  <Lock size={13} /> Place Order — {formatPrice(total)}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="btn-gold flex items-center gap-2 px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold"
                >
                  Continue <ChevronRight size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Order summary */}
          <div className="h-fit lg:sticky lg:top-28 bg-jet border border-white/10 p-6">
            <h3 className="text-sm tracking-[0.2em] uppercase font-semibold mb-5">Order Summary</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-5">
              {cart.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3">
                  <div className="w-14 h-16 bg-rich overflow-hidden flex-shrink-0 relative">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-cover" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-white/20 backdrop-blur-sm rounded-full text-[10px] flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs leading-tight line-clamp-2">{item.product.name}</p>
                    <p className="text-[10px] text-white/50 mt-1">{item.size} · {item.color}</p>
                  </div>
                  <p className="text-xs tabular-nums flex-shrink-0">{formatPrice(item.product.price * item.quantity)}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Subtotal</span>
                <span className="tabular-nums">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Shipping</span>
                <span className="tabular-nums">{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">Tax (est.)</span>
                <span className="tabular-nums">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-white/10 mt-2">
                <span className="text-[11px] tracking-[0.2em] uppercase font-semibold">Total</span>
                <span className="text-lg font-medium text-gold tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-[10px] text-white/50 tracking-wider">
              <Shield size={12} className="text-gold" /> Secure SSL Encrypted Checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormInput({
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full bg-jet border px-4 py-3 text-sm text-white focus:outline-none transition-colors',
          error ? 'border-red-500/60' : 'border-white/20 focus:border-gold'
        )}
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}

function ReviewSection({ title, value, onEdit }: { title: string; value: string; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/5">
      <div>
        <p className="text-[10px] tracking-[0.2em] uppercase text-gold/80 mb-1">{title}</p>
        <p className="text-sm text-white/80">{value}</p>
      </div>
      <button onClick={onEdit} className="text-[10px] tracking-wider uppercase text-white/50 hover:text-gold transition-colors flex-shrink-0 mt-1">
        Edit
      </button>
    </div>
  );
}
