import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const time = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(new Date());
        setTimeStr(`${time} PKT`);
      } catch (e) {
        setTimeStr(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-dark-950 border-t border-white/[0.08] relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Copyright */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
            <span className="font-display font-bold text-base text-white">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-silver-400/60">•</span>
            <span className="text-xs font-mono text-silver-400">
              {PERSONAL_INFO.role}
            </span>
          </div>
          <p className="text-xs text-silver-400/70">
            © 2026 {PERSONAL_INFO.name}. All rights reserved. Built with precision and care.
          </p>
        </div>

        {/* Center: Live Karachi Time */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 font-mono text-xs text-silver-300">
          <span className="w-2 h-2 rounded-full bg-blush-500 animate-ping"></span>
          <span>Karachi, PK:</span>
          <span className="text-white font-bold tracking-wider">{timeStr}</span>
        </div>

        {/* Right: Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-mono font-semibold text-silver-400 hover:text-white transition-colors group"
        >
          <span>Back to Top</span>
          <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-blush-500 group-hover:text-white flex items-center justify-center transition-all">
            <ArrowUp className="w-3.5 h-3.5" />
          </div>
        </button>

      </div>
    </footer>
  );
};
