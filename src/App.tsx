import React, { useState, useEffect } from 'react';
import { Screen, CartItem, MenuItem, GroupOrderConfig, Participant } from './types';
import { INITIAL_PARTICIPANTS, MENU_ITEMS } from './data';
import MenuScreen from './components/MenuScreen';
import SetupGroupScreen from './components/SetupGroupScreen';
import InviteScreen from './components/InviteScreen';
import CartScreen from './components/CartScreen';
import CheckoutScreen from './components/CheckoutScreen';
import StatusScreen from './components/StatusScreen';
import { Coffee, Users, ShoppingBag, Receipt } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('MENU');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [groupConfig, setGroupConfig] = useState<GroupOrderConfig>({
    deadlineMinutes: 45,
    inviteCode: '8y2x-9Lp1',
    isActive: false,
    joinedCount: 4,
  });
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Initialize cart with 1x Americano + 1x Iced Americano to match the Collaborative Cart screenshot!
  useEffect(() => {
    const defaultAmericano = MENU_ITEMS.find(m => m.id === 'americano');
    const defaultIcedAmericano = MENU_ITEMS.find(m => m.id === 'iced_americano');
    
    const initialCart: CartItem[] = [];
    if (defaultAmericano) {
      initialCart.push({ menuItem: defaultAmericano, quantity: 1 });
    }
    if (defaultIcedAmericano) {
      initialCart.push({ menuItem: defaultIcedAmericano, quantity: 1 });
    }
    setCart(initialCart);
  }, []);

  const handleAddToCart = (menuItem: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });

    // Also update Host items in the participants list to keep state synchronized
    setParticipants((prev) =>
      prev.map((p) => {
        if (p.isHost) {
          const itemExists = p.items.find((it) => it.menuItemId === menuItem.id);
          if (itemExists) {
            return {
              ...p,
              items: p.items.map((it) =>
                it.menuItemId === menuItem.id ? { ...it, quantity: it.quantity + 1 } : it
              ),
            };
          }
          return {
            ...p,
            items: [...p.items, { menuItemId: menuItem.id, quantity: 1 }],
          };
        }
        return p;
      })
    );
  };

  const handleRemoveFromCart = (menuItem: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((item) => item.menuItem.id !== menuItem.id);
      }
      return prev.map((item) =>
        item.menuItem.id === menuItem.id ? { ...item, quantity: item.quantity - 1 } : item
      );
    });

    setParticipants((prev) =>
      prev.map((p) => {
        if (p.isHost) {
          const itemExists = p.items.find((it) => it.menuItemId === menuItem.id);
          if (!itemExists) return p;
          if (itemExists.quantity === 1) {
            return {
              ...p,
              items: p.items.filter((it) => it.menuItemId !== menuItem.id),
            };
          }
          return {
            ...p,
            items: p.items.map((it) =>
              it.menuItemId === menuItem.id ? { ...it, quantity: it.quantity - 1 } : it
            ),
          };
        }
        return p;
      })
    );
  };

  const handleStartGroup = () => {
    setCurrentScreen('SETUP_GROUP');
  };

  const handleGroupCreated = (deadline: number) => {
    setGroupConfig((prev) => ({
      ...prev,
      deadlineMinutes: deadline,
      isActive: true,
    }));
    setCurrentScreen('INVITE');
  };

  const handleGoToMenu = () => {
    setCurrentScreen('MENU');
  };

  const handleContinueToCheckout = () => {
    setCurrentScreen('CHECKOUT');
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setCurrentScreen('STATUS');
  };

  // Bottom Navigation helper
  const handleTabNavigation = (tab: 'MENU' | 'GROUP' | 'CART' | 'STATUS') => {
    if (tab === 'MENU') {
      setCurrentScreen('MENU');
    } else if (tab === 'GROUP') {
      if (!groupConfig.isActive) {
        setCurrentScreen('SETUP_GROUP');
      } else {
        setCurrentScreen('INVITE');
      }
    } else if (tab === 'CART') {
      setCurrentScreen('CART');
    } else if (tab === 'STATUS') {
      if (orderPlaced) {
        setCurrentScreen('STATUS');
      } else {
        // Quick visual toggle or allow direct viewing of order summary anyway to test!
        setCurrentScreen('STATUS');
      }
    }
  };

  const getHostSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  };

  const totalCartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  // Determine current active tab
  const getActiveTab = (): 'MENU' | 'GROUP' | 'CART' | 'STATUS' => {
    if (currentScreen === 'MENU') return 'MENU';
    if (currentScreen === 'SETUP_GROUP' || currentScreen === 'INVITE') return 'GROUP';
    if (currentScreen === 'CART') return 'CART';
    if (currentScreen === 'STATUS') return 'STATUS';
    return 'MENU';
  };

  const activeTab = getActiveTab();

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-white shadow-2xl relative border-x border-zinc-100/50">
      {/* Scrollable screen area */}
      <div className="flex-1 flex flex-col overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex-1 flex flex-col"
          >
            {currentScreen === 'MENU' && (
              <MenuScreen
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                groupConfig={groupConfig}
                onStartGroup={handleStartGroup}
                onNavigate={handleTabNavigation}
              />
            )}
            {currentScreen === 'SETUP_GROUP' && (
              <SetupGroupScreen
                onBack={() => setCurrentScreen('MENU')}
                onGroupCreated={handleGroupCreated}
              />
            )}
            {currentScreen === 'INVITE' && (
              <InviteScreen
                onBack={() => setCurrentScreen('SETUP_GROUP')}
                onGoToMenu={handleGoToMenu}
                inviteCode={groupConfig.inviteCode}
              />
            )}
            {currentScreen === 'CART' && (
              <CartScreen
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onContinueToCheckout={handleContinueToCheckout}
                onBack={() => setCurrentScreen('MENU')}
                participants={participants}
              />
            )}
            {currentScreen === 'CHECKOUT' && (
              <CheckoutScreen
                onBack={() => setCurrentScreen('CART')}
                onPlaceOrder={handlePlaceOrder}
                participants={participants}
                hostSubtotal={getHostSubtotal()}
              />
            )}
            {currentScreen === 'STATUS' && (
              <StatusScreen
                onBack={() => setCurrentScreen('MENU')}
                hostSubtotal={getHostSubtotal()}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Persistent Bottom Tab Bar per Screenshots */}
      {currentScreen !== 'CHECKOUT' && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-zinc-100 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] rounded-t-2xl z-50">
          <div className="flex justify-around items-center px-4 pt-3 pb-8">
            {/* Menu Tab */}
            <button
              onClick={() => handleTabNavigation('MENU')}
              className={`flex flex-col items-center justify-center transition-all duration-300 rounded-xl px-4 py-1.5 cursor-pointer ${
                activeTab === 'MENU'
                  ? 'text-zinc-950 bg-zinc-100 font-extrabold scale-105'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              <Coffee className="h-5 w-5" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-1">
                Menu
              </span>
            </button>

            {/* Group Tab */}
            <button
              onClick={() => handleTabNavigation('GROUP')}
              className={`flex flex-col items-center justify-center transition-all duration-300 rounded-xl px-4 py-1.5 relative cursor-pointer ${
                activeTab === 'GROUP'
                  ? 'text-zinc-950 bg-zinc-100 font-extrabold scale-105'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {groupConfig.isActive && (
                <span className="absolute top-1 right-3 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              )}
              <Users className="h-5 w-5" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-1">
                Group
              </span>
            </button>

            {/* Cart Tab */}
            <button
              onClick={() => handleTabNavigation('CART')}
              className={`flex flex-col items-center justify-center transition-all duration-300 rounded-xl px-4 py-1.5 relative cursor-pointer ${
                activeTab === 'CART'
                  ? 'text-zinc-950 bg-zinc-100 font-extrabold scale-105'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {totalCartCount > 0 && (
                <span className="absolute -top-0.5 right-3 bg-green-700 text-white font-mono text-[9px] font-black h-4 min-w-4 px-1 rounded-full flex items-center justify-center border border-white shadow-sm animate-bounce">
                  {totalCartCount}
                </span>
              )}
              <ShoppingBag className="h-5 w-5" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-1">
                Cart
              </span>
            </button>

            {/* Status Tab */}
            <button
              onClick={() => handleTabNavigation('STATUS')}
              className={`flex flex-col items-center justify-center transition-all duration-300 rounded-xl px-4 py-1.5 relative cursor-pointer ${
                activeTab === 'STATUS'
                  ? 'text-zinc-950 bg-zinc-100 font-extrabold scale-105'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {orderPlaced && (
                <span className="absolute top-1 right-3 flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              )}
              <Receipt className="h-5 w-5" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-1">
                Status
              </span>
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
