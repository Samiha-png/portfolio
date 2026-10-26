import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3.5 bg-dark-900/85 backdrop-blur-xl border-b border-white/[0.07] shadow-2xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-dark-950 border border-white/10 flex items-center justify-center font-display font-black text-lg text-white shadow-lg group-hover:border-blush-500/50 group-hover:shadow-glow-pink transition-all duration-300 transform group-hover:rotate-6">
              <span className="text-gradient-blush">S</span>
              <span className="text-white">K</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-display font-bold text-white tracking-tight flex items-center gap-1.5">
                {PERSONAL_INFO.name}
                <Sparkles className="w-3 h-3 text-blush-400 opacity-80" />
              </div>
              <div className="text-[10px] font-mono text-silver-400/80 uppercase tracking-widest">
                Full-Stack Dev
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-900/60 border border-white/10 backdrop-blur-md px-3 py-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-xs font-semibold text-silver-400 hover:text-white rounded-full transition-all duration-200 hover:bg-white/[0.06] tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available</span>
            </div>
            <a
              href="#contact"
              className="px-5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-blush-500 to-blush-600 hover:from-blush-400 hover:to-blush-500 text-white shadow-glow-pink transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-1.5"
            >
              Let's Talk
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5 text-blush-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-dark-900/98 backdrop-blur-2xl border-b border-white/10 px-6 py-8 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-semibold text-silver-200 hover:text-blush-400 py-2 border-b border-white/5 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Available for Opportunities</span>
                </div>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 rounded-xl text-center text-xs font-bold tracking-wider uppercase bg-blush-500 text-white shadow-glow-pink"
                >
                  Let's Build Something
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
