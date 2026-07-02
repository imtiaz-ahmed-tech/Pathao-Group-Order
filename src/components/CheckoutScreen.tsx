import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, Wallet, Coins, Utensils } from 'lucide-react';
import { Participant } from '../types';
import { PARTICIPANTS_AVATARS, HOST_AVATAR } from '../data';

interface CheckoutScreenProps {
  onBack: () => void;
  onPlaceOrder: () => void;
  participants: Participant[];
  hostSubtotal: number;
}

export default function CheckoutScreen({
  onBack,
  onPlaceOrder,
  participants,
  hostSubtotal,
}: CheckoutScreenProps) {
  const [selectedMethod, setSelectedMethod] = useState<'PATHAO_PAY' | 'CASH'>('PATHAO_PAY');
  const [summaryExpanded, setSummaryExpanded] = useState(false);

  // Math variables
  const subtotal = hostSubtotal + 280 + 370 + 620; // Host + Boby + Ishmi + Diana
  const deliveryFee = 40;
  const serviceFee = 10;
  const totalAmount = subtotal + deliveryFee + serviceFee;
  const averagePerPerson = totalAmount / 4;

  return (
    <div className="flex-1 bg-zinc-50 pb-36">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 shadow-sm flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:bg-zinc-100 transition-colors p-2 rounded-full flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-zinc-900" />
          </button>
          <h1 className="text-zinc-950 font-headline font-bold text-lg">Group Order</h1>
        </div>
        <div className="flex items-center">
          <span className="text-zinc-900 font-headline font-bold text-xs bg-zinc-100 px-3 py-1 rounded-full">4 Joined</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-6 px-6 max-w-md mx-auto space-y-6">
        {/* Order Summary section */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black font-headline tracking-tight text-zinc-950">Order Summary</h2>
            <button onClick={onBack} className="text-zinc-900 text-xs font-semibold underline underline-offset-4 cursor-pointer">
              Edit Basket
            </button>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-zinc-100 space-y-4">
            <div
              onClick={() => setSummaryExpanded(!summaryExpanded)}
              className="flex justify-between items-center cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-900">
                  <Utensils className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-extrabold text-sm text-zinc-900">North End Coffee Roasters</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Ishmam, Bobby, Ishmi + 1 other</p>
                </div>
              </div>
              {summaryExpanded ? (
                <ChevronUp className="h-5 w-5 text-zinc-400 group-hover:text-zinc-600" />
              ) : (
                <ChevronDown className="h-5 w-5 text-zinc-400 group-hover:text-zinc-600" />
              )}
            </div>

            {summaryExpanded && (
              <div className="pt-3 border-t border-zinc-100 space-y-2.5 text-xs animate-fadeIn">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Americano (Host)</span>
                  <span className="font-bold text-zinc-700">৳{hostSubtotal}.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Iced Americano (Bobby)</span>
                  <span className="font-bold text-zinc-700">৳280.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Caramel Latte (Ishmi)</span>
                  <span className="font-bold text-zinc-700">৳370.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">House Almond Croissant (Claire)</span>
                  <span className="font-bold text-zinc-700">৳620.00</span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Individual Totals Section */}
        <section className="space-y-3">
          <h2 className="text-lg font-black font-headline tracking-tight text-zinc-950">Individual Totals</h2>
          <div className="grid grid-cols-1 gap-3">
            {/* Host */}
            <div className="bg-white/70 p-4 rounded-xl border border-zinc-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-300 overflow-hidden shrink-0 border border-white">
                  <img src={HOST_AVATAR} className="w-full h-full object-cover" alt="Ishmam" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-zinc-900">Ishmam (Host)</p>
                  <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-extrabold">Your split</p>
                </div>
              </div>
              <p className="font-bold text-sm text-zinc-950">৳{hostSubtotal}.00</p>
            </div>

            {/* Bobby */}
            <div className="bg-white/70 p-4 rounded-xl border border-zinc-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-300 overflow-hidden shrink-0 border border-white">
                  <img src={PARTICIPANTS_AVATARS.bobby} className="w-full h-full object-cover" alt="Bobby" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-zinc-900">Bobby</p>
                  <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-extrabold">1 item</p>
                </div>
              </div>
              <p className="font-bold text-sm text-zinc-950">৳280.00</p>
            </div>

            {/* Ishmi */}
            <div className="bg-white/70 p-4 rounded-xl border border-zinc-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-300 overflow-hidden shrink-0 border border-white">
                  <img src={PARTICIPANTS_AVATARS.ishmi} className="w-full h-full object-cover" alt="Ishmi" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-zinc-900">Ishmi</p>
                  <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-extrabold">1 item</p>
                </div>
              </div>
              <p className="font-bold text-sm text-zinc-950">৳370.00</p>
            </div>

            {/* Diana */}
            <div className="bg-white/70 p-4 rounded-xl border border-zinc-100 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-300 overflow-hidden shrink-0 border border-white">
                  <img src={PARTICIPANTS_AVATARS.claire} className="w-full h-full object-cover" alt="Diana" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-zinc-900">Diana</p>
                  <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-extrabold">1 item</p>
                </div>
              </div>
              <p className="font-bold text-sm text-zinc-950">৳620.00</p>
            </div>
          </div>
        </section>

        {/* Detailed Breakdown Card */}
        <section className="space-y-3">
          <h2 className="text-lg font-black font-headline tracking-tight text-zinc-950">Payment Breakdown</h2>
          <div className="bg-white rounded-2xl p-5 border border-zinc-100 shadow-sm space-y-3.5">
            <div className="flex justify-between text-xs font-semibold text-zinc-500">
              <span>Subtotal</span>
              <span className="text-zinc-900 font-bold">৳{subtotal}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-zinc-500 items-center">
              <div className="flex items-center gap-1.5">
                <span>Delivery Fee</span>
                <span className="text-[9px] bg-zinc-100 text-zinc-800 border border-zinc-200/50 px-2 py-0.5 rounded font-black tracking-wide">
                  SPLIT 4 WAYS
                </span>
              </div>
              <span className="text-zinc-900 font-bold">৳{deliveryFee}</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-zinc-500">
              <span>Service Fee & Tax</span>
              <span className="text-zinc-900 font-bold">৳{serviceFee}</span>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex justify-between items-end">
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-zinc-400">Total Amount</p>
                <p className="text-3xl font-black font-headline tracking-tight text-zinc-950 mt-0.5">
                  ৳{totalAmount}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-400 font-semibold italic">
                  Average ৳{averagePerPerson.toFixed(2)} per person
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Selection */}
        <section className="space-y-3">
          <h2 className="text-lg font-black font-headline tracking-tight text-zinc-950">Payment Method</h2>
          <div className="space-y-3">
            {/* Pathao Pay */}
            <div
              onClick={() => setSelectedMethod('PATHAO_PAY')}
              className={`flex items-center justify-between p-4 bg-white rounded-2xl cursor-pointer transition-all border ${
                selectedMethod === 'PATHAO_PAY'
                  ? 'border-zinc-900 ring-2 ring-zinc-900/5'
                  : 'border-zinc-100 hover:border-zinc-200'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                <span className="p-2 bg-zinc-100 rounded-xl text-zinc-900">
                  <Wallet className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-extrabold text-sm text-zinc-900">Pathao Pay</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Balance: ৳2,450.00</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'PATHAO_PAY' ? 'border-zinc-900 bg-zinc-900' : 'border-zinc-300'
                }`}
              >
                {selectedMethod === 'PATHAO_PAY' && <span className="w-2 h-2 rounded-full bg-white"></span>}
              </div>
            </div>

            {/* Cash on Delivery */}
            <div
              onClick={() => setSelectedMethod('CASH')}
              className={`flex items-center justify-between p-4 bg-white rounded-2xl cursor-pointer transition-all border ${
                selectedMethod === 'CASH'
                  ? 'border-zinc-900 ring-2 ring-zinc-900/5'
                  : 'border-zinc-100 hover:border-zinc-200'
              }`}
            >
              <div className="flex items-center gap-4 text-left">
                <span className="p-2 bg-zinc-100 rounded-xl text-zinc-400">
                  <Coins className="h-5 w-5 text-zinc-800" />
                </span>
                <div>
                  <p className="font-extrabold text-sm text-zinc-900">Cash on Delivery</p>
                  <p className="text-xs text-zinc-400 mt-0.5">Pay when food arrives</p>
                </div>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedMethod === 'CASH' ? 'border-zinc-900 bg-zinc-900' : 'border-zinc-300'
                }`}
              >
                {selectedMethod === 'CASH' && <span className="w-2 h-2 rounded-full bg-white"></span>}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed bottom Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white shadow-[0_-8px_24px_rgba(0,0,0,0.06)] px-6 py-6 border-t border-zinc-100 z-50">
        <div className="max-w-md mx-auto flex flex-col gap-4">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Final Amount</span>
            <span className="text-2xl font-black text-zinc-950 font-headline">৳{totalAmount}</span>
          </div>
          <button
            onClick={onPlaceOrder}
            className="w-full bg-zinc-900 text-white py-4.5 rounded-xl font-headline font-bold text-base shadow-xl hover:bg-zinc-800 active:scale-[0.98] transition-all cursor-pointer"
          >
            Place Group Order
          </button>
          <p className="text-center text-[10px] text-zinc-400 px-6 leading-relaxed">
            By placing this order, you agree to the group terms. The host is responsible for initial payment.
          </p>
        </div>
      </div>
    </div>
  );
}
