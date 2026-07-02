import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, MapPin, Phone, MessageCircle, Clock, Check, Coffee, Receipt, CreditCard, Send, Plus } from 'lucide-react';
import { MAP_URL, RIDER_AVATAR_URL, HOST_AVATAR, PARTICIPANTS_AVATARS } from '../data';
import { ChatMessage } from '../types';

interface StatusScreenProps {
  onBack: () => void;
  hostSubtotal: number;
}

export default function StatusScreen({ onBack, hostSubtotal }: StatusScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      senderName: 'Ishmam',
      avatar: HOST_AVATAR,
      message: 'Hey group, starting the coffee run. Pick your favorites soon!',
      timestamp: '08:12 PM',
      isSystem: false,
    },
    {
      id: 'm2',
      senderName: 'System',
      avatar: '',
      message: 'Group Order timer initialized: 45 minutes remaining.',
      timestamp: '08:13 PM',
      isSystem: true,
    },
    {
      id: 'm3',
      senderName: 'Ishmi',
      avatar: PARTICIPANTS_AVATARS.ishmi,
      message: 'Oh thank god, desperately need that Caramel Latte today 😭☕️',
      timestamp: '08:15 PM',
      isSystem: false,
    },
    {
      id: 'm4',
      senderName: 'Diana',
      avatar: PARTICIPANTS_AVATARS.diana,
      message: 'Almond Croissant is locked in. Let me know when the rider starts!',
      timestamp: '08:17 PM',
      isSystem: false,
    },
    {
      id: 'm5',
      senderName: 'System',
      avatar: '',
      message: 'Group order placed successfully! Samin is your assigned rider.',
      timestamp: '08:21 PM',
      isSystem: true,
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    const newMsg: ChatMessage = {
      id: `m-custom-${Date.now()}`,
      senderName: 'You (Host)',
      avatar: HOST_AVATAR,
      message: text,
      timestamp: 'Just now',
      isSystem: false,
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputMessage('');

    // Simulate quick funny reply from Bobby or Ishmi after 2 seconds
    setTimeout(() => {
      const replies = [
        "Samin is the fastest rider around! 🛵🚀",
        "Can't wait! 🤤🤤",
        "Coffee is life, thank you for hosting!",
        "Dressing on the side! Wait, I mean, extra whipped cream on the latte!",
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const botMsg: ChatMessage = {
        id: `m-bot-${Date.now()}`,
        senderName: Math.random() > 0.5 ? 'Bobby' : 'Ishmi',
        avatar: Math.random() > 0.5 ? PARTICIPANTS_AVATARS.bobby : PARTICIPANTS_AVATARS.ishmi,
        message: randomReply,
        timestamp: 'Just now',
        isSystem: false,
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 2000);
  };

  return (
    <div className="flex-1 bg-zinc-50 pb-32">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100 shadow-sm flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="hover:bg-zinc-100 transition-colors p-2 rounded-full flex items-center justify-center">
            <ArrowLeft className="h-5 w-5 text-zinc-900" />
          </button>
          <h1 className="text-zinc-950 font-headline font-bold text-lg">Group Order</h1>
        </div>
        <div className="flex items-center bg-zinc-100 px-3 py-1 rounded-full">
          <span className="text-zinc-900 font-headline font-bold text-xs">4 Joined</span>
        </div>
      </header>

      {/* Main container */}
      <main className="px-4 py-6 max-w-md mx-auto space-y-6">
        {/* Live Map Section */}
        <section className="relative w-full h-[320px] rounded-3xl overflow-hidden bg-zinc-200 shadow-md border border-zinc-200">
          <img
            src={MAP_URL}
            alt="Real-time map view"
            className="w-full h-full object-cover filter grayscale opacity-90"
          />

          {/* Simulated Location Indicator - pulsing pin */}
          <div className="absolute top-[35%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
            <div className="relative">
              <span className="absolute inline-flex h-8 w-8 rounded-full bg-zinc-900/30 animate-ping -left-1.5 -top-1.5"></span>
              <div className="bg-zinc-950 text-white p-2.5 rounded-full shadow-lg relative z-10 border border-zinc-700/50">
                <MapPin className="h-4 w-4 text-emerald-400 fill-emerald-400" />
              </div>
            </div>
          </div>

          {/* Map Overlay UI: Locate Me */}
          <div className="absolute inset-0 p-4 pointer-events-none flex flex-col justify-between">
            <div className="flex justify-end">
              <button className="bg-white p-2 rounded-xl shadow-md pointer-events-auto hover:bg-zinc-50 active:scale-95 transition-all">
                <MapPin className="h-5 w-5 text-zinc-900" />
              </button>
            </div>

            {/* Floating Rider Info */}
            <div className="bg-white/95 backdrop-blur-md shadow-xl p-4 rounded-2xl flex items-center gap-4 pointer-events-auto border border-zinc-200/40 transform transition-transform hover:scale-[1.01]">
              <div className="relative shrink-0">
                <img
                  src={RIDER_AVATAR_URL}
                  alt="Rider Samin"
                  className="w-12 h-12 rounded-full object-cover border border-zinc-100"
                />
                <div className="absolute -bottom-1 -right-1 bg-zinc-950 text-white p-1 rounded-full border-2 border-white leading-none shadow">
                  <span className="text-[9px] font-black uppercase">🛵</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none">Rider</p>
                <h3 className="font-headline font-black text-zinc-900 text-base mt-1">Samin</h3>
              </div>
              <div className="flex gap-2 shrink-0">
                <a
                  href="tel:01700000000"
                  className="w-10 h-10 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-zinc-900 active:scale-95 transition-all"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <button
                  onClick={() => handleSendMessage("Hi Samin, is the order on the way?")}
                  className="w-10 h-10 rounded-full bg-zinc-950 text-white hover:bg-zinc-850 flex items-center justify-center active:scale-95 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Status Tracker Stepper */}
        <section className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-headline font-black text-lg text-zinc-900">Arriving in 12 mins</h2>
              <p className="text-zinc-400 text-xs mt-0.5 font-semibold">Estimated delivery at 8:45 PM</p>
            </div>
            <div className="h-10 w-10 flex items-center justify-center bg-zinc-100 rounded-full text-zinc-900">
              <Clock className="h-5 w-5" />
            </div>
          </div>

          {/* Stepper Steps */}
          <div className="relative px-1">
            {/* Background line */}
            <div className="absolute top-[14px] left-4 right-4 h-0.5 bg-zinc-100">
              <div className="h-full bg-zinc-900 w-[66.6%] transition-all duration-1000"></div>
            </div>

            <div className="relative flex justify-between text-center">
              {/* Placed */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center z-10 shadow border-2 border-white">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-zinc-900">Placed</span>
              </div>

              {/* Preparing */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center z-10 shadow border-2 border-white">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-zinc-900">Preparing</span>
              </div>

              {/* On Way */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center z-10 shadow-lg border-2 border-white ring-4 ring-zinc-100">
                  <span className="text-xs">🛵</span>
                </div>
                <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-zinc-900">On Way</span>
              </div>

              {/* Delivered */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-200 text-zinc-400 flex items-center justify-center z-10 border-2 border-white">
                  <span className="text-xs">🏠</span>
                </div>
                <span className="font-headline font-bold text-[10px] uppercase tracking-wider text-zinc-400">Delivered</span>
              </div>
            </div>
          </div>
        </section>

        {/* Group Chat & Messages */}
        <section className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
            <h3 className="font-headline font-bold text-sm text-zinc-900">Group Chat</h3>
            <span className="text-[9px] font-black text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded uppercase tracking-wider">
              4 Active
            </span>
          </div>

          {/* Chat Messages Log */}
          <div className="h-[220px] overflow-y-auto p-4 space-y-3.5 no-scrollbar scroll-smooth">
            {messages.map((msg) => {
              if (msg.isSystem) {
                return (
                  <div key={msg.id} className="text-center py-1">
                    <span className="inline-block bg-zinc-100 text-zinc-500 font-medium text-[10px] px-3 py-1 rounded-full">
                      {msg.message}
                    </span>
                  </div>
                );
              }
              const isMe = msg.senderName.includes('You');
              return (
                <div key={msg.id} className={`flex gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`}>
                  {!isMe && (
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-zinc-100 shrink-0 border border-zinc-200/50">
                      <img src={msg.avatar} alt={msg.senderName} className="w-full h-full object-cover filter grayscale" />
                    </div>
                  )}
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                    isMe
                      ? 'bg-zinc-900 text-white rounded-tr-none'
                      : 'bg-zinc-100 text-zinc-800 rounded-tl-none'
                  }`}>
                    <p className="font-black text-[9px] uppercase tracking-wider mb-0.5 opacity-60">
                      {msg.senderName}
                    </p>
                    <p className="leading-relaxed font-sans font-medium text-left">{msg.message}</p>
                    <p className="text-[8px] opacity-40 mt-1 text-right">{msg.timestamp}</p>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          <div className="px-4 py-2 bg-zinc-50/30 border-t border-zinc-100 flex gap-1.5 overflow-x-auto no-scrollbar whitespace-nowrap">
            {["Can't wait! 🤤", "Samin is on fire! 🔥", "Where is my latte? 👀", "Thanks for hosting!"].map((phrase) => (
              <button
                key={phrase}
                onClick={() => handleSendMessage(phrase)}
                className="text-[10px] bg-white hover:bg-zinc-100 text-zinc-700 font-bold px-3 py-1.5 rounded-full border border-zinc-200/60 shadow-sm shrink-0 active:scale-95 transition-all cursor-pointer"
              >
                {phrase}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-3 border-t border-zinc-100 flex gap-2">
            <input
              type="text"
              placeholder="Message group..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
              className="flex-1 bg-zinc-100 border-none rounded-full py-2 px-4 text-xs focus:outline-none focus:ring-1 focus:ring-zinc-300 font-sans"
            />
            <button
              onClick={() => handleSendMessage(inputMessage)}
              className="p-2 bg-zinc-950 text-white rounded-full hover:bg-zinc-850 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* Shared Summary Card */}
        <section className="space-y-4">
          <h3 className="font-headline font-black text-lg text-zinc-900 px-1">Shared Summary</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Big list container */}
            <div className="col-span-2 bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest leading-none">Café</p>
                  <h4 className="font-headline font-black text-lg text-zinc-900 mt-1">North End Coffee Roasters</h4>
                </div>
                <div className="p-2.5 bg-zinc-100 rounded-xl text-zinc-900">
                  <Coffee className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-2 border-b border-zinc-100 text-zinc-600">
                  <span>Americano (Host)</span>
                  <span className="font-bold text-zinc-800">৳{hostSubtotal}.00</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-100 text-zinc-600">
                  <span>Iced Americano (Bobby)</span>
                  <span className="font-bold text-zinc-800">৳280.00</span>
                </div>
                <div className="flex justify-between py-2 border-b border-zinc-100 text-zinc-600">
                  <span>House Almond Croissant (Claire)</span>
                  <span className="font-bold text-zinc-800">৳620.00</span>
                </div>
                <div className="flex justify-between py-2 text-zinc-600">
                  <span>Caramel Latte (Ishmi)</span>
                  <span className="font-bold text-zinc-800">৳370.00</span>
                </div>
              </div>
            </div>

            {/* Total Order value card */}
            <div className="bg-zinc-950 text-white p-5 rounded-2xl flex flex-col justify-between shadow-md relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-16 h-16 bg-zinc-800 rounded-full blur-xl opacity-50"></div>
              <Receipt className="h-5 w-5 text-zinc-300" />
              <div className="mt-6 text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Total Order</p>
                <p className="text-xl font-headline font-black tracking-tight mt-0.5">
                  ৳{hostSubtotal + 280 + 370 + 620 + 50}
                </p>
              </div>
            </div>

            {/* Your Split card */}
            <div className="bg-zinc-100 border border-zinc-200/50 p-5 rounded-2xl flex flex-col justify-between shadow-sm">
              <CreditCard className="h-5 w-5 text-zinc-900" />
              <div className="mt-6 text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">Your Split</p>
                <p className="text-xl font-headline font-black text-zinc-950 tracking-tight mt-0.5">
                  ৳{hostSubtotal + 12.50} {/* Your share of fees: 50 / 4 = 12.50 */}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
