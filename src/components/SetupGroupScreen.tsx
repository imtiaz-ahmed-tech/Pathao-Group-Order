import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, Lock, Users, ArrowRight } from 'lucide-react';
import { HOST_AVATAR, PARTICIPANTS_AVATARS } from '../data';

interface SetupGroupScreenProps {
  onBack: () => void;
  onGroupCreated: (deadline: number) => void;
}

export default function SetupGroupScreen({ onBack, onGroupCreated }: SetupGroupScreenProps) {
  const [selectedDeadline, setSelectedDeadline] = useState<number>(45);

  return (
    <div className="flex-1 bg-zinc-50 pb-32">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-zinc-100 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:bg-zinc-100 transition-colors p-2 rounded-full flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-zinc-900" />
          </button>
          <h1 className="font-headline font-bold text-lg text-zinc-900">Group Order</h1>
        </div>
        <div className="text-zinc-500 font-sans text-xs font-bold bg-zinc-100 px-3 py-1 rounded-full">
          4 Joined
        </div>
      </header>

      {/* Main Container */}
      <main className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Editorial Headline */}
        <section className="text-left space-y-1.5">
          <h2 className="font-headline text-3xl font-black tracking-tight text-zinc-950 leading-tight">
            Set Up Group Order
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Establish the boundaries. Once the timer expires, the basket locks for all participants.
          </p>
        </section>

        {/* Bento Grid Layout */}
        <div className="space-y-4">
          {/* Host Profile Card */}
          <div className="bg-white p-5 rounded-2xl flex items-center gap-4 shadow-sm border border-zinc-100">
            <div className="relative shrink-0">
              <img
                src={HOST_AVATAR}
                alt="Group Host"
                className="w-14 h-14 rounded-full object-cover border-2 border-zinc-50"
              />
              <div className="absolute -bottom-1 -right-1 bg-zinc-900 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              </div>
            </div>
            <div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-zinc-400 font-black">
                Group Host
              </span>
              <h3 className="font-headline font-extrabold text-lg text-zinc-900">
                Ishmam
              </h3>
            </div>
          </div>

          {/* Deadline Selector */}
          <div className="bg-zinc-100/75 border border-zinc-200/50 p-5 rounded-2xl space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="font-headline font-bold text-zinc-900 text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-zinc-500" />
                Order Deadline
              </h4>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[30, 45, 60].map((mins) => {
                const isActive = selectedDeadline === mins;
                return (
                  <button
                    key={mins}
                    onClick={() => setSelectedDeadline(mins)}
                    className={`py-4 rounded-xl flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white border-2 border-zinc-900 shadow-md ring-2 ring-zinc-900/5'
                        : 'bg-zinc-200/50 border border-transparent hover:bg-zinc-200/80 text-zinc-500'
                    }`}
                  >
                    <span className={`font-headline font-black text-xl ${isActive ? 'text-zinc-950' : 'text-zinc-600'}`}>
                      {mins}
                    </span>
                    <span className="text-[9px] uppercase font-bold tracking-wider opacity-80">
                      Minutes
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Progress Bar */}
            <div className="relative h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden mt-2">
              <div
                className="absolute left-0 top-0 h-full bg-zinc-950 rounded-full transition-all duration-300"
                style={{ width: selectedDeadline === 30 ? '33.3%' : selectedDeadline === 45 ? '66.6%' : '100%' }}
              />
            </div>
          </div>

          {/* Lock Preview - High Contrast Display */}
          <div className="bg-zinc-950 text-white p-6 rounded-2xl flex flex-col items-center text-center shadow-lg relative overflow-hidden">
            {/* Soft decorative blur */}
            <div className="absolute -right-12 -top-12 w-24 h-24 bg-zinc-800 rounded-full blur-2xl opacity-40"></div>
            
            <span className="text-[10px] uppercase tracking-[0.2em] font-black mb-2 text-zinc-400">
              Projected Lock Time
            </span>
            <div className="font-headline font-black text-5xl tracking-tighter mb-4 tabular-nums">
              {selectedDeadline}:00
            </div>
            <div className="flex items-center gap-1.5 bg-zinc-800 px-4 py-2 rounded-full border border-zinc-700/50">
              <Lock className="h-3.5 w-3.5 text-zinc-300" />
              <p className="font-sans text-xs font-semibold text-zinc-200">
                Group will lock in {selectedDeadline}:00
              </p>
            </div>
          </div>

          {/* Active Participants preview */}
          <div className="bg-white p-5 rounded-2xl border border-zinc-100 flex items-center justify-between shadow-sm">
            <div>
              <h4 className="font-headline font-bold text-zinc-900 text-sm">
                Active Participants
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">Ready to order</p>
            </div>
            <div className="flex -space-x-2.5 overflow-hidden">
              <img
                src={HOST_AVATAR}
                alt="Ishmam"
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
              />
              <img
                src={PARTICIPANTS_AVATARS.ishmi}
                alt="Ishmi"
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
              />
              <img
                src={PARTICIPANTS_AVATARS.bobby}
                alt="Bobby"
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover"
              />
              <div className="inline-block h-8 w-8 rounded-full bg-zinc-200 ring-2 ring-white flex items-center justify-center">
                <span className="text-[9px] font-black text-zinc-600">+1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="space-y-4 pt-4">
          <button
            onClick={() => onGroupCreated(selectedDeadline)}
            className="w-full bg-zinc-900 text-white py-4.5 rounded-xl font-headline font-bold text-base flex items-center justify-center gap-2.5 shadow-xl transition-all duration-200 hover:bg-zinc-800 active:scale-[0.98]"
          >
            Create Group
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className="text-center text-[10px] text-zinc-400 font-sans leading-relaxed px-6">
            By creating this group, you agree to host and manage the final checkout for all participants.
          </p>
        </div>
      </main>
    </div>
  );
}
