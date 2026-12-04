import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Command,
  Home,
  User,
  Briefcase,
  FolderGit2,
  Workflow,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#', id: 'home', icon: Home },
  { label: 'About', href: '#about', id: 'about', icon: User },
  { label: 'Services', href: '#services', id: 'services', icon: Briefcase },
  { label: 'Projects', href: '#projects', id: 'projects', icon: FolderGit2 },
  { label: 'Process', href: '#process', id: 'process', icon: Workflow },
  { label: 'Contact', href: '#contact', id: 'contact', icon: Mail },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  // Track scroll + progress
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.id)
      .filter((id) => id !== 'home')
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));

    // Special case: if near top, set home active
    const handleTop = () => {
      if (window.scrollY < 300) setActiveId('home');
    };
    window.addEventListener('scroll', handleTop, { passive: true });

    return () => {
      sections.forEach((s) => observer.unobserve(s));
      window.removeEventListener('scroll', handleTop);
    };
  }, []);

  // Update sliding indicator position
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const activeEl = nav.querySelector<HTMLAnchorElement>(`[data-nav-id="${activeId}"]`);
    if (activeEl) {
      const navRect = nav.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: elRect.left - navRect.left,
        width: elRect.width,
      });
    }
  }, [activeId, scrolled]);

  // Escape to close mobile
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock body when mobile open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-2.5 bg-dark-900/80 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)]'
            : 'py-5 bg-transparent'
        }`}
      >
        {/* Scroll progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blush-500 via-fuchsia-500 to-cyan-400 transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group shrink-0"
            onClick={() => setActiveId('home')}
          >
            <div className="relative">
              {/* Glow ring behind logo */}
              <div className="absolute inset-0 rounded-xl bg-blush-500/40 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-dark-950 border border-white/10 flex items-center justify-center font-display font-black text-lg shadow-lg group-hover:border-blush-500/60 transition-all duration-500 transform group-hover:rotate-[-6deg] group-hover:scale-105">
                <span className="text-gradient-blush">S</span>
                <span className="text-white">K</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-display font-bold text-white tracking-tight flex items-center gap-1.5">
                {PERSONAL_INFO.name}
                <Sparkles className="w-3 h-3 text-blush-400 opacity-80 group-hover:rotate-12 transition-transform" />
              </div>
              <div className="text-[10px] font-mono text-silver-400/80 uppercase tracking-widest">
                Full-Stack Dev
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            ref={navRef}
            className="hidden md:flex items-center gap-0.5 relative bg-zinc-900/50 border border-white/[0.08] backdrop-blur-xl px-1.5 py-1.5 rounded-full shadow-inner"
          >
            {/* Sliding active indicator */}
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-gradient-to-r from-blush-500/90 to-blush-600/90 shadow-[0_0_20px_-4px_rgba(244,63,94,0.6)]"
              animate={{ left: indicator.left, width: indicator.width }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              style={{ pointerEvents: 'none' }}
            />

            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-nav-id={link.id}
                  className={`relative z-10 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-300 tracking-wide ${
                    isActive
                      ? 'text-white'
                      : 'text-silver-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Command-K hint */}
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/10 text-[10px] font-mono text-silver-500">
              <Command className="w-3 h-3" />
              <span>K</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </span>
              <span>Available</span>
            </div>

            <a
              href="#contact"
              className="group relative px-5 py-2 rounded-xl text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-blush-500 to-blush-600 text-white shadow-glow-pink transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-1.5 overflow-hidden"
            >
              <span className="relative z-10">Let's Talk</span>
              <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden relative p-2 rounded-xl bg-zinc-900/80 border border-white/10 text-white backdrop-blur-md focus:outline-none hover:border-blush-500/40 transition-colors"
            aria-label="Toggle navigation"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  <X className="w-5 h-5 text-blush-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block"
                >
                  <Menu className="w-5 h-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-3 top-[72px] z-50 rounded-2xl bg-dark-900/95 backdrop-blur-2xl border border-white/10 shadow-2xl md:hidden overflow-hidden"
            >
              {/* Decorative top line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blush-500/60 to-transparent" />

              <div className="p-5">
                <div className="text-[10px] font-mono uppercase tracking-widest text-silver-500 mb-3 px-2">
                  // Navigation
                </div>
                <div className="flex flex-col">
                  {NAV_LINKS.map((link, i) => {
                    const Icon = link.icon;
                    const isActive = activeId === link.id;
                    return (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        onClick={() => {
                          setMobileOpen(false);
                          setActiveId(link.id);
                        }}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                        className={`flex items-center justify-between px-3 py-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-blush-500/10 text-white border border-blush-500/30'
                            : 'text-silver-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-blush-400' : 'text-silver-500'}`} />
                          <span className="text-sm font-semibold">
                            {link.label}
                          </span>
                        </span>
                        {isActive && (
                          <span className="text-[9px] font-mono uppercase tracking-widest text-blush-400">
                            Active
                          </span>
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                <div className="pt-4 mt-3 border-t border-white/10 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                    <span>Available for Opportunities</span>
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="group relative w-full py-3 rounded-xl text-center text-xs font-bold tracking-wider uppercase bg-blush-500 text-white shadow-glow-pink flex items-center justify-center gap-2 overflow-hidden"
                  >
                    <span className="relative z-10">Let's Build Something</span>
                    <ArrowUpRight className="relative z-10 w-3.5 h-3.5" />
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12" />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};