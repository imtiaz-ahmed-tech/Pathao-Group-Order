import React, { useEffect, useState } from 'react';
import { ArrowLeft, Timer, ShoppingBag, Plus, Minus, ArrowRight, Lock } from 'lucide-react';
import { CartItem, MenuItem, Participant } from '../types';
import { HOST_AVATAR, PARTICIPANTS_AVATARS, MENU_ITEMS } from '../data';

interface CartScreenProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  onContinueToCheckout: () => void;
  onBack: () => void;
  participants: Participant[];
}

export default function CartScreen({
  cart,
  onAddToCart,
  onRemoveFromCart,
  onContinueToCheckout,
  onBack,
  participants: initialParticipants,
}: CartScreenProps) {
  // Setup countdown simulation: starting at 14 minutes, 23 seconds
  const [secondsLeft, setSecondsLeft] = useState(863); 
  const [bobbyStatus, setBobbyStatus] = useState<'ADDING' | 'LOCKED'>('ADDING');
  const [bobbyItems, setBobbyItems] = useState<{ menuItemId: string; quantity: number }[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate Bobby finishing adding items after 5 seconds to show dynamic state!
  useEffect(() => {
    const timeout = setTimeout(() => {
      setBobbyStatus('LOCKED');
      setBobbyItems([{ menuItemId: 'iced_americano', quantity: 1 }]);
    }, 5500);
    return () => clearTimeout(timeout);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs} left`;
  };

  const getHostSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  };

  const getParticipantSubtotal = (p: Participant) => {
    if (p.id === 'bobby') {
      if (bobbyStatus === 'ADDING') return 0;
      return bobbyItems.reduce((sum, bit) => {
        const mi = MENU_ITEMS.find((m) => m.id === bit.menuItemId);
        return sum + (mi?.price || 0) * bit.quantity;
      }, 0);
    }
    return p.items.reduce((sum, pit) => {
      const mi = MENU_ITEMS.find((m) => m.id === pit.menuItemId);
      return sum + (mi?.price || 0) * pit.quantity;
    }, 0);
  };

  const getGroupTotal = () => {
    const hostTotal = getHostSubtotal();
    const otherTotal = initialParticipants
      .filter((p) => !p.isHost)
      .reduce((sum, p) => sum + getParticipantSubtotal(p), 0);
    return hostTotal + otherTotal;
  };

  return (
    <div className="flex-1 bg-zinc-50 pb-44">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 shadow-sm flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:bg-zinc-100 transition-colors p-2 rounded-full flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-zinc-900" />
          </button>
          <h1 className="text-lg font-headline font-bold tracking-tight text-zinc-950">Group Order</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-zinc-100 rounded-full text-zinc-800">
          <Timer className="h-4 w-4 text-zinc-700 fill-current animate-pulse" />
          <span className="font-headline font-bold text-xs tracking-tight tabular-nums">
            {formatTime(secondsLeft)}
          </span>
        </div>
      </header>

      {/* Main Content Scroll Container */}
      <main className="pt-24 px-4 space-y-6 max-w-md mx-auto">
        {/* Lock Banner */}
        <div className="bg-zinc-100/80 border border-zinc-200/50 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <p className="text-xs font-semibold text-zinc-800">Active Session: 4 Joined</p>
          </div>
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-zinc-400">
            Host: You
          </span>
        </div>

        {/* Host items card */}
        <section className="space-y-3">
          <div className="flex justify-between items-end px-1">
            <h2 className="text-xl font-headline font-black text-zinc-900">Your Items</h2>
            <span className="text-xs font-bold text-zinc-500">
              Subtotal: ৳{getHostSubtotal()}
            </span>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-zinc-100 shadow-sm space-y-4">
            {cart.length === 0 ? (
              <div className="py-6 text-center text-zinc-400 space-y-2">
                <ShoppingBag className="h-8 w-8 mx-auto stroke-1" />
                <p className="text-xs font-medium">Your personal basket is empty.</p>
                <button onClick={onBack} className="text-xs text-green-700 font-extrabold underline cursor-pointer">
                  Add some coffee!
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.menuItem.id} className="flex gap-4 border-b border-zinc-100 last:border-none pb-4 last:pb-0">
                  <div className="w-16 h-16 bg-zinc-100 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-full h-full object-cover filter grayscale"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-extrabold text-zinc-900 text-sm truncate">{item.menuItem.name}</h3>
                      <span className="font-bold text-sm text-zinc-800">৳{item.menuItem.price * item.quantity}</span>
                    </div>
                    {item.menuItem.description && (
                      <p className="text-[10px] text-zinc-400 truncate">{item.menuItem.description}</p>
                    )}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => onRemoveFromCart(item.menuItem)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-zinc-100 text-zinc-800 hover:bg-zinc-200 active:scale-95 transition-all cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-headline font-black text-xs tabular-nums text-zinc-950">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onAddToCart(item.menuItem)}
                        className="w-7 h-7 flex items-center justify-center rounded-lg bg-zinc-100 text-zinc-800 hover:bg-zinc-200 active:scale-95 transition-all cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Other Participants Section */}
        <section className="space-y-4">
          <h2 className="text-lg font-headline font-black text-zinc-900 px-1">Other Participants</h2>

          {/* Bob's Dynamic Status Indicator */}
          <div className="bg-white rounded-2xl p-4 border border-zinc-100 shadow-sm border-l-4 border-zinc-900">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-xs font-black text-white overflow-hidden">
                  <img src={PARTICIPANTS_AVATARS.bobby} alt="Bobby" className="w-full h-full object-cover" />
                </div>
                <span className="font-headline font-extrabold text-sm text-zinc-900">Bobby</span>
              </div>
              <div className="flex items-center gap-2">
                {bobbyStatus === 'ADDING' ? (
                  <span className="text-[10px] font-black text-zinc-500 animate-pulse bg-zinc-100 px-2.5 py-1 rounded-full border border-zinc-200/50">
                    ADDING ITEMS...
                  </span>
                ) : (
                  <span className="text-xs font-bold text-zinc-900 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-100">
                    LOCKED • ৳{getParticipantSubtotal(initialParticipants.find((p) => p.id === 'bobby')!)}
                  </span>
                )}
              </div>
            </div>
            {bobbyStatus === 'LOCKED' && (
              <div className="pl-11 mt-3 space-y-1 text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>1x Iced Americano</span>
                  <span className="font-bold text-zinc-700">৳280</span>
                </div>
              </div>
            )}
          </div>

          {/* Ishmi Section */}
          <div className="bg-zinc-100/50 rounded-2xl p-4 border border-zinc-200/40">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-600 overflow-hidden">
                  <img src={PARTICIPANTS_AVATARS.ishmi} alt="Ishmi" className="w-full h-full object-cover" />
                </div>
                <span className="font-headline font-extrabold text-sm text-zinc-900">Ishmi</span>
              </div>
              <span className="font-bold text-sm text-zinc-900">৳370</span>
            </div>
            <div className="pl-11 space-y-1 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>1x Caramel Latte</span>
                <span className="font-semibold text-zinc-700">৳370</span>
              </div>
              <p className="text-[11px] text-zinc-400 italic">"Make it iced please!"</p>
            </div>
          </div>

          {/* Claire - Cart Locked simulation card per Screen 4 */}
          <div className="bg-zinc-100/50 rounded-2xl p-4 border border-zinc-200/40 opacity-60 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-100/10 backdrop-blur-[0.5px] z-10">
              <div className="bg-zinc-900/90 text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm">
                <Lock className="h-3 w-3" />
                Cart Locked
              </div>
            </div>
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-600 overflow-hidden">
                  <img src={PARTICIPANTS_AVATARS.claire} alt="Claire" className="w-full h-full object-cover" />
                </div>
                <span className="font-headline font-extrabold text-sm text-zinc-900">Claire</span>
              </div>
              <span className="font-bold text-sm text-zinc-900">৳620</span>
            </div>
            <div className="pl-11 space-y-1 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>1x House Almond Croissant</span>
                <span className="font-semibold text-zinc-700">৳620</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed bottom Checkout bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-100 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] px-6 pt-4 pb-8 z-40">
        <div className="max-w-md mx-auto space-y-4">
          <div className="flex justify-between items-end">
            <div className="space-y-0.5">
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                Total (4 people)
              </p>
              <p className="text-2xl font-headline font-black tracking-tighter text-zinc-950">
                ৳{getGroupTotal()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-black text-green-700 uppercase bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
                Delivery: Free
              </p>
            </div>
          </div>
          <button
            onClick={onContinueToCheckout}
            disabled={cart.length === 0}
            className={`w-full py-4 rounded-xl font-headline font-extrabold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
              cart.length === 0
                ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none'
                : 'bg-zinc-900 text-white hover:bg-zinc-800'
            }`}
          >
            Continue to Checkout
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
