import React, { useState } from 'react';
import { MenuItem, CartItem, GroupOrderConfig } from '../types';
import { MENU_ITEMS, LOGO_URL, PROMO_BANNER_DECORATION_URL } from '../data';
import { Search, Star, Info, Users, Clock, Flame, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface MenuScreenProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onRemoveFromCart: (item: MenuItem) => void;
  groupConfig: GroupOrderConfig;
  onStartGroup: () => void;
  onNavigate: (tab: 'MENU' | 'GROUP' | 'CART' | 'STATUS') => void;
}

export default function MenuScreen({
  cart,
  onAddToCart,
  onRemoveFromCart,
  groupConfig,
  onStartGroup,
  onNavigate,
}: MenuScreenProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Most Popular' | 'Hot & Iced Drinks' | 'Refreshing Drinks'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter items
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getQuantityInCart = (itemId: string) => {
    const item = cart.find((c) => c.menuItem.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <div className="flex-1 pb-32">
      {/* Top Search & Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-100">
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-3 flex items-center text-zinc-400">
              <Search className="h-4 w-4" />
            </span>
            <input
              type="text"
              placeholder="Search Dishes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-100 border-none rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-300 font-sans"
            />
          </div>
          <button className="p-1 hover:bg-zinc-100 rounded-full transition-colors">
            <Info className="h-5 w-5 text-zinc-600" />
          </button>
        </div>
      </header>

      {/* Restaurant Header */}
      <section className="px-4 py-4 flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 border border-zinc-200 rounded-lg overflow-hidden flex-shrink-0 bg-white p-1 shadow-sm">
            <img src={LOGO_URL} alt="North End Logo" className="w-full h-full object-contain filter grayscale" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-extrabold font-headline tracking-tight text-zinc-950 leading-tight">
              NORTH END Coffee Roasters – Gulshan-1
            </h1>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-xs font-semibold text-zinc-600">
              <span className="flex items-center gap-0.5 text-amber-600">
                <Star className="h-3.5 w-3.5 fill-current text-yellow-500" />
                4.8
              </span>
              <span className="text-zinc-300 font-normal">|</span>
              <span className="underline text-zinc-500 font-medium">(5739 reviews)</span>
              <span className="text-zinc-300 font-normal">•</span>
              <span className="text-zinc-500">
                <span className="line-through mr-1 text-zinc-400">৳60</span>
                <span className="text-green-700 font-bold">৳40 delivery</span>
              </span>
            </div>
          </div>
        </div>

        {/* Group Order Trigger */}
        {groupConfig.isActive ? (
          <button
            onClick={() => onNavigate('GROUP')}
            className="w-full bg-zinc-900 text-white flex items-center justify-between px-4 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.99] hover:bg-zinc-800"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-headline font-bold">ACTIVE GROUP ORDER</span>
              <span className="bg-zinc-800 text-zinc-200 text-xs px-2 py-0.5 rounded-full">
                {groupConfig.joinedCount} Joined
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-300 font-medium">
              View Status
              <ChevronRight className="h-4 w-4" />
            </div>
          </button>
        ) : (
          <button
            id="start-group-order-btn"
            onClick={onStartGroup}
            className="w-full flex items-center justify-center gap-2 py-3 border-2 border-zinc-900 rounded-xl font-bold text-sm uppercase tracking-wider bg-white text-zinc-900 shadow-sm active:bg-zinc-50 transition-all cursor-pointer hover:bg-zinc-50"
          >
            <Users className="h-4 w-4" />
            Start Group Order
          </button>
        )}
      </section>

      {/* Promo Banner */}
      <section className="px-4 py-1">
        <div className="relative bg-amber-50/70 rounded-2xl p-4 overflow-hidden border border-amber-200/60 shadow-sm">
          <div className="flex items-center gap-4 relative z-10 pr-20">
            <div className="bg-orange-500 text-white p-2.5 rounded-xl shadow-inner shrink-0">
              <span className="text-xs font-black tracking-widest block leading-none">10%</span>
              <span className="text-[8px] font-bold block uppercase mt-0.5 text-center">Off</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-900">
                Use code <span className="font-bold text-orange-600 bg-orange-100/50 px-1.5 py-0.5 rounded">ELITEAPRIL</span>
              </p>
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                to get 10% off on orders over BDT 299 (Applicable for Robi Users)
              </p>
            </div>
          </div>
          {/* Decorative Trophy vector hotlink */}
          <div className="absolute right-0 top-0 bottom-0 w-24 flex items-center justify-end opacity-20 pointer-events-none">
            <img src={PROMO_BANNER_DECORATION_URL} alt="Promo Trophy" className="h-full object-contain filter grayscale" />
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <nav className="mt-4 border-b border-zinc-100 sticky top-[57px] bg-white z-30 shadow-sm">
        <div className="flex overflow-x-auto no-scrollbar px-4 gap-5">
          {(['All', 'Most Popular', 'Hot & Iced Drinks', 'Refreshing Drinks'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 py-3 whitespace-nowrap font-bold text-sm transition-all border-b-2 relative ${
                activeCategory === cat
                  ? 'border-green-700 text-green-700 font-extrabold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {cat === 'Most Popular' && <span className="text-orange-500 font-sans">🔥</span>}
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* Menu List */}
      <main className="p-4 space-y-8">
        {/* Most Popular Grid */}
        {(activeCategory === 'All' || activeCategory === 'Most Popular') && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flame className="h-5 w-5 text-orange-500 fill-current" />
              <h2 className="text-lg font-black font-headline text-zinc-900">Most Popular</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {MENU_ITEMS.filter(item => item.category === 'Most Popular').map((item) => {
                const qty = getQuantityInCart(item.id);
                return (
                  <motion.div
                    key={item.id}
                    layoutId={`menu-card-${item.id}`}
                    className="flex flex-col gap-2.5 bg-white p-3 rounded-2xl border border-zinc-100/80 shadow-sm"
                  >
                    <div className="relative aspect-square bg-zinc-100 rounded-xl overflow-hidden group">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover filter grayscale transition-all duration-300 group-hover:scale-105"
                      />
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[85%]">
                        {qty > 0 ? (
                          <div className="flex items-center justify-between bg-white border border-green-700 text-green-700 font-extrabold rounded-lg shadow-md p-1.5 text-xs">
                            <button
                              onClick={() => onRemoveFromCart(item)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-zinc-100 rounded font-bold text-lg leading-none"
                            >
                              -
                            </button>
                            <span className="font-mono text-sm">{qty}</span>
                            <button
                              onClick={() => onAddToCart(item)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-zinc-100 rounded font-bold text-lg leading-none"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => onAddToCart(item)}
                            className="w-full bg-white border border-green-700 text-green-700 font-extrabold py-2 rounded-lg shadow-sm text-xs hover:bg-zinc-50 transition-colors cursor-pointer"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-zinc-900 leading-tight truncate">{item.name}</h3>
                      <p className="text-xs font-bold text-zinc-800 mt-1">৳{item.price}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Hot & Iced Drinks Category */}
        {(activeCategory === 'All' || activeCategory === 'Hot & Iced Drinks') && (
          <div className="pt-4 border-t border-zinc-100">
            <h2 className="text-lg font-black font-headline text-zinc-900 mb-4">Hot & Iced Drinks</h2>
            <div className="space-y-4">
              {MENU_ITEMS.filter(item => item.category === 'Hot & Iced Drinks').map((item) => {
                const qty = getQuantityInCart(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex justify-between items-start gap-4 p-3.5 bg-white rounded-2xl border border-zinc-100/80 shadow-sm"
                  >
                    <div className="flex-1 min-w-0 pr-2">
                      <h3 className="font-bold text-zinc-900 text-base">{item.name}</h3>
                      <p className="text-sm font-bold text-zinc-800 mt-1">৳{item.price}</p>
                      {item.description && (
                        <p className="text-xs text-zinc-400 mt-1 truncate max-w-xs">{item.description}</p>
                      )}
                    </div>
                    <div className="relative w-24 h-24 shrink-0">
                      <div className="w-full h-full bg-zinc-100 rounded-xl overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover filter grayscale" />
                      </div>
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[85%]">
                        {qty > 0 ? (
                          <div className="flex items-center justify-between bg-white border border-green-700 text-green-700 font-extrabold rounded-lg shadow-md p-1 text-xs">
                            <button
                              onClick={() => onRemoveFromCart(item)}
                              className="w-5 h-5 flex items-center justify-center hover:bg-zinc-100 rounded font-bold"
                            >
                              -
                            </button>
                            <span className="font-mono text-sm">{qty}</span>
                            <button
                              onClick={() => onAddToCart(item)}
                              className="w-5 h-5 flex items-center justify-center hover:bg-zinc-100 rounded font-bold"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => onAddToCart(item)}
                            className="w-full bg-white border border-green-700 text-green-700 font-extrabold py-1.5 rounded-lg shadow-md text-xs hover:bg-zinc-50 transition-colors"
                          >
                            ADD
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {filteredItems.length === 0 && (
          <div className="py-12 text-center text-zinc-400">
            <p className="text-sm font-medium">No coffee matches your search.</p>
          </div>
        )}
      </main>
    </div>
  );
}
