import React, { useState } from 'react';
import { ArrowLeft, Copy, Check, MessageSquare, Send, ArrowRight } from 'lucide-react';
import { PARTICIPANTS_AVATARS, HOST_AVATAR } from '../data';

interface InviteScreenProps {
  onBack: () => void;
  onGoToMenu: () => void;
  inviteCode: string;
}

export default function InviteScreen({ onBack, onGoToMenu, inviteCode }: InviteScreenProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `pathao.com/group/${inviteCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex-1 bg-zinc-50 pb-32">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:bg-zinc-100 transition-colors p-2 rounded-full flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-zinc-950" />
          </button>
          <h1 className="font-headline font-bold text-lg text-zinc-950">Group Order</h1>
        </div>
        <div className="text-zinc-950 font-bold bg-zinc-100 px-3 py-1 rounded-full text-xs">
          4 Joined
        </div>
      </header>

      {/* Main Body */}
      <main className="px-6 py-8 max-w-md mx-auto space-y-8">
        {/* Title */}
        <section className="text-center space-y-1.5">
          <h2 className="font-headline font-black text-3.5xl tracking-tight text-zinc-950">
            Invite Friends
          </h2>
          <p className="text-zinc-500 text-sm leading-relaxed max-w-xs mx-auto">
            Share the link and start your group feast. The more, the merrier.
          </p>
        </section>

        {/* Link Card */}
        <div className="relative">
          <div className="bg-white rounded-2xl p-6 border border-zinc-200/60 shadow-sm space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block">
              Unique Group Link
            </label>
            <div className="flex items-center justify-between gap-3 bg-zinc-100 rounded-xl p-3.5 border border-zinc-200/20">
              <span className="font-mono text-xs truncate text-zinc-600 select-all pr-2">
                {shareUrl}
              </span>
              <button
                onClick={handleCopy}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-bold text-xs transition-all active:scale-95 text-white shadow-sm shrink-0 ${
                  copied ? 'bg-green-700' : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy Link
                  </>
                )}
              </button>
            </div>
          </div>
          {/* Subtle glow decoration */}
          <div className="absolute -right-2 -bottom-2 w-24 h-24 bg-zinc-200/40 -z-10 rounded-full blur-2xl"></div>
        </div>

        {/* Share Channels */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex flex-col items-center justify-center py-6 bg-white border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-colors group active:scale-[0.99] shadow-sm">
            <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-inner">
              <MessageSquare className="h-6 w-6 text-zinc-800" />
            </div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-zinc-900">
              WhatsApp
            </span>
          </button>
          
          <button className="flex flex-col items-center justify-center py-6 bg-white border border-zinc-100 rounded-2xl hover:bg-zinc-50 transition-colors group active:scale-[0.99] shadow-sm">
            <div className="w-14 h-14 rounded-full bg-zinc-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-inner">
              <Send className="h-6 w-6 text-zinc-800" />
            </div>
            <span className="font-headline font-bold text-xs uppercase tracking-widest text-zinc-900">
              Messenger
            </span>
          </button>
        </div>

        {/* Live Momentum Card */}
        <section className="bg-zinc-100/60 rounded-2xl p-6 border border-zinc-200/40 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline font-bold text-zinc-950 text-sm">
              Participants
            </h3>
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-red-600 text-white text-[9px] font-black tracking-widest rounded-full animate-pulse shadow-sm">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              LIVE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center py-2">
            <div className="flex -space-x-3 mb-5">
              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden ring-1 ring-zinc-200/50">
                <img src={HOST_AVATAR} className="w-full h-full object-cover" alt="Ishmam" />
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden ring-1 ring-zinc-200/50">
                <img src={PARTICIPANTS_AVATARS.ishmi} className="w-full h-full object-cover" alt="Ishmi" />
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden ring-1 ring-zinc-200/50">
                <img src={PARTICIPANTS_AVATARS.bobby} className="w-full h-full object-cover" alt="Bobby" />
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-white bg-zinc-200 flex items-center justify-center text-zinc-400 ring-1 ring-zinc-200/50">
                <span className="text-xs font-bold font-sans">+</span>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-zinc-900 font-extrabold text-base">
                Waiting for friends to join...
              </p>
              <p className="text-zinc-400 text-xs font-semibold">
                3 people are currently viewing the link
              </p>
            </div>
          </div>
        </section>

        {/* Go to Menu button */}
        <div className="pt-2">
          <button
            onClick={onGoToMenu}
            className="w-full bg-zinc-900 text-white py-4.5 rounded-xl font-headline font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:bg-zinc-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Go to Menu
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </main>
    </div>
  );
}
