'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { User, Package, Heart, MapPin, LogOut, ChevronRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { cn, formatPrice } from '@/lib/utils';
import Logo from '@/components/Logo';

type View = 'signin' | 'register' | 'dashboard' | 'orders' | 'addresses' | 'account-wishlist';

export default function AccountPage() {
  const { wishlist } = useStore();
  const [view, setView] = useState<View>('signin');
  const [signedIn, setSignedIn] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', firstName: '', lastName: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const demoOrders = [
    { id: 'SR123456', date: 'March 15, 2025', status: 'Delivered', total: 146, items: 2 },
    { id: 'SR122890', date: 'February 28, 2025', status: 'Delivered', total: 89, items: 1 },
    { id: 'SR121234', date: 'February 10, 2025', status: 'Shipped', total: 220, items: 3 },
  ];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email required';
    if (!formData.password || formData.password.length < 4) newErrors.password = 'Password required';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSignedIn(true);
      setView('dashboard');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = 'Required';
    if (!formData.lastName) newErrors.lastName = 'Required';
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Valid email required';
    if (!formData.password || formData.password.length < 6) newErrors.password = 'Min 6 characters';
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSignedIn(true);
      setView('dashboard');
    }
  };

  // Demo notice banner
  const DemoNotice = () => (
    <div className="bg-gold/10 border border-gold/20 p-3 text-xs text-gold/90 text-center mb-6 leading-relaxed">
      Demo mode — This is a frontend demonstration. No actual account will be created. Form submissions are simulated.
    </div>
  );

  if (!signedIn) {
    return (
      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-md mx-auto px-5">
          <div className="text-center mb-8">
            <Logo variant="stacked" color="white-gold" className="mx-auto mb-6 scale-75" />
            {view === 'signin' ? (
              <>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
                <p className="text-sm text-white/60">Sign in to your Solid Racks account</p>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
                <p className="text-sm text-white/60">Join Solid Racks for faster checkout</p>
              </>
            )}
          </div>

          <DemoNotice />

          <div className="bg-rich border border-white/10 p-6 md:p-8">
            {view === 'signin' ? (
              <form onSubmit={handleSignIn} className="space-y-4">
                <FormField label="Email" type="email" value={formData.email} onChange={(v) => setFormData({ ...formData, email: v })} error={errors.email} />
                <FormField label="Password" type="password" value={formData.password} onChange={(v) => setFormData({ ...formData, password: v })} error={errors.password} />
                <button type="submit" className="btn-gold w-full py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold mt-4">
                  Sign In
                </button>
                <div className="text-center pt-2">
                  <p className="text-xs text-white/60">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => { setView('register'); setErrors({}); }} className="text-gold hover:underline">
                      Create one
                    </button>
                  </p>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField label="First Name" value={formData.firstName} onChange={(v) => setFormData({ ...formData, firstName: v })} error={errors.firstName} />
                  <FormField label="Last Name" value={formData.lastName} onChange={(v) => setFormData({ ...formData, lastName: v })} error={errors.lastName} />
                </div>
                <FormField label="Email" type="email" value={formData.email} onChange={(v) => setFormData({ ...formData, email: v })} error={errors.email} />
                <FormField label="Password" type="password" value={formData.password} onChange={(v) => setFormData({ ...formData, password: v })} error={errors.password} />
                <button type="submit" className="btn-gold w-full py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold mt-4">
                  Create Account
                </button>
                <div className="text-center pt-2">
                  <p className="text-xs text-white/60">
                    Already have an account?{' '}
                    <button type="button" onClick={() => { setView('signin'); setErrors({}); }} className="text-gold hover:underline">
                      Sign in
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  const accountMenu = [
    { id: 'dashboard' as View, label: 'Overview', icon: User },
    { id: 'orders' as View, label: 'Order History', icon: Package },
    { id: 'account-wishlist' as View, label: 'Wishlist', icon: Heart },
    { id: 'addresses' as View, label: 'Saved Addresses', icon: MapPin },
  ];

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">My Account</h1>
        <p className="text-sm text-white/60 mb-8">Welcome back{formData.firstName ? `, ${formData.firstName}` : ''}.</p>

        <DemoNotice />

        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar */}
          <aside className="bg-rich border border-white/10 p-4 h-fit">
            <nav className="space-y-1">
              {accountMenu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-3 text-xs tracking-wider uppercase transition-colors',
                    view === item.id ? 'bg-gold/10 text-gold' : 'text-white/70 hover:text-gold hover:bg-white/5'
                  )}
                >
                  <item.icon size={15} strokeWidth={1.5} />
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => { setSignedIn(false); setView('signin'); }}
                className="w-full flex items-center gap-3 px-3 py-3 text-xs tracking-wider uppercase text-white/60 hover:text-red-400 transition-colors mt-4 border-t border-white/5 pt-4"
              >
                <LogOut size={15} strokeWidth={1.5} /> Sign Out
              </button>
            </nav>
          </aside>

          {/* Content */}
          <div>
            {view === 'dashboard' && (
              <div className="space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatCard label="Total Orders" value="3" icon={Package} />
                  <StatCard label="Wishlist Items" value={String(wishlist.length)} icon={Heart} />
                  <StatCard label="Saved Addresses" value="1" icon={MapPin} />
                </div>
                <div className="bg-rich border border-white/10 p-6">
                  <h2 className="text-sm tracking-[0.2em] uppercase font-semibold mb-4">Recent Orders</h2>
                  <div className="space-y-3">
                    {demoOrders.slice(0, 2).map((order) => (
                      <div key={order.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                        <div>
                          <p className="text-sm font-medium">{order.id}</p>
                          <p className="text-xs text-white/50">{order.date} · {order.items} items</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm tabular-nums">{formatPrice(order.total)}</p>
                          <p className="text-[10px] text-gold tracking-wider uppercase">{order.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setView('orders')} className="text-[10px] tracking-[0.2em] uppercase text-gold mt-4 flex items-center gap-1 hover:underline">
                    View all orders <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            )}

            {view === 'orders' && (
              <div className="space-y-4 animate-fade-in">
                <h2 className="text-xl font-semibold mb-2">Order History</h2>
                {demoOrders.map((order) => (
                  <div key={order.id} className="bg-rich border border-white/10 p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-medium">Order #{order.id}</p>
                        <p className="text-xs text-white/50 mt-1">Placed on {order.date}</p>
                      </div>
                      <span className={cn(
                        'text-[10px] tracking-wider uppercase px-2 py-1',
                        order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-gold/20 text-gold'
                      )}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <p className="text-xs text-white/60">{order.items} items</p>
                      <p className="text-sm font-medium tabular-nums">{formatPrice(order.total)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {view === 'account-wishlist' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold mb-6">My Wishlist</h2>
                {wishlistProducts.length === 0 ? (
                  <div className="bg-rich border border-white/10 p-10 text-center">
                    <Heart size={40} strokeWidth={1} className="text-white/20 mx-auto mb-4" />
                    <p className="text-white/70 mb-4">Your wishlist is empty.</p>
                    <Link href="/men" className="btn-gold inline-flex px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase font-semibold">
                      Browse Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlistProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                  </div>
                )}
              </div>
            )}

            {view === 'addresses' && (
              <div className="animate-fade-in">
                <h2 className="text-xl font-semibold mb-6">Saved Addresses</h2>
                <div className="bg-rich border border-white/10 p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-gold mb-2">Default Shipping</p>
                      <p className="text-sm text-white/90">
                        {formData.firstName || 'Alex'} {formData.lastName || 'Rivera'}
                      </p>
                      <p className="text-sm text-white/60 mt-1">
                        123 Urban Street<br />
                        Brooklyn, NY 11201<br />
                        United States
                      </p>
                    </div>
                    <button className="text-[10px] tracking-wider uppercase text-white/50 hover:text-gold">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, value, onChange, error, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; error?: string; type?: string }) {
  return (
    <div>
      <label className="block text-[10px] tracking-[0.2em] uppercase text-white/60 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'w-full bg-jet border px-4 py-3 text-sm text-white focus:outline-none transition-colors',
          error ? 'border-red-500/60' : 'border-white/20 focus:border-gold'
        )}
      />
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
    </div>
  );
}

function StatCard({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div className="bg-rich border border-white/10 p-5">
      <Icon size={20} strokeWidth={1.5} className="text-gold mb-3" />
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-[10px] tracking-[0.2em] uppercase text-white/60">{label}</p>
    </div>
  );
}
