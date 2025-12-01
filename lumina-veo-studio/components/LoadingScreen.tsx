import React, { useEffect, useState } from 'react';
import { LOADING_MESSAGES } from '../constants';

export const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-white/80 backdrop-blur-2xl transition-all duration-1000 overflow-hidden">
      {/* Subtle Pastel Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-100/30 blur-[60px] rounded-full animate-pulse pointer-events-none" />

      <div className="relative w-24 h-24 mb-12">
        <div className="absolute inset-0 rounded-full border border-slate-100 border-l-purple-200 animate-[spin_8s_linear_infinite]"></div>
        <div className="absolute inset-2 rounded-full border border-slate-50 border-t-emerald-100/50 animate-[spin_4s_linear_infinite_reverse]"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-slate-800 rounded-full animate-pulse shadow-[0_0_20px_rgba(30,41,59,0.3)]"></div>
        </div>
      </div>
      
      <div className="h-8 overflow-hidden text-center relative z-10">
        <p key={messageIndex} className="text-slate-500 font-light tracking-[0.2em] uppercase text-xs animate-[float_3s_ease-in-out_infinite]">
          {LOADING_MESSAGES[messageIndex]}
        </p>
      </div>
    </div>
  );
};