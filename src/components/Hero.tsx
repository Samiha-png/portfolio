import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Send,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Sparkles,
  Zap,
  MousePointer2,
  Code2,
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { Avatar3D } from './Avatar3D';

export const Hero: React.FC = () => {
  const avatarWrapRef = useRef<HTMLDivElement>(null);

  // Pull live stats from your data
  const liveCount = PROJECTS.filter((p) => p.liveUrl).length;
  const totalCount = PROJECTS.length;
  const techCount = new Set(PROJECTS.flatMap((p) => p.tags)).size;

  // Mouse-tracked parallax for the avatar (max ±10px)
  const handleAvatarMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = avatarWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    el.style.transform = `translate3d(${x * 20}px, ${y * 20}px, 0)`;
  };

  const handleAvatarLeave = () => {
    const el = avatarWrapRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-dark-900">
      {/* Background 3D Perspective Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.14]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
            maskImage:
              'radial-gradient(ellipse 60% 50% at 50% 50%, #000 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Atmospheric gradient mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-b from-blush-500/10 via-fuchsia-600/5 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/[0.06] blur-[140px] pointer-events-none -z-10 orb-drift" />

      {/* Floating decorative orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] left-[8%] w-2 h-2 rounded-full bg-blush-400/60 blur-[1px] pointer-events-none -z-10"
      />
      <motion.div
        animate={{ y: [0, 15, 0], x: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[62%] right-[12%] w-1.5 h-1.5 rounded-full bg-cyan-400/60 blur-[1px] pointer-events-none -z-10"
      />
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[22%] left-[15%] w-1 h-1 rounded-full bg-fuchsia-400/70 pointer-events-none -z-10"
      />

      {/* Top scan-line accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-blush-500/40 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Status Pill */}
            <motion.div variants={item}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6 backdrop-blur-md hover:border-blush-500/40 transition-colors">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blush-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blush-500" />
                </span>
                <span className="text-xs font-mono font-medium text-silver-200 tracking-wide">
                  Available for New Challenges
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={item}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.92] text-white uppercase mb-4"
            >
              <span className="text-gradient-silver">Hi, I'm</span>{' '}
              <span className="text-gradient-blush relative inline-block">
                Samiha
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{
                    delay: 0.8,
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute -bottom-1 left-0 h-[3px] bg-gradient-to-r from-blush-500 via-fuchsia-500 to-transparent rounded-full"
                />
              </span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.div variants={item} className="flex items-center gap-2 mb-6">
              <Terminal className="w-4 h-4 text-blush-400 hidden sm:inline" />
              <p className="font-mono text-xs sm:text-sm md:text-base font-semibold text-silver-200 uppercase tracking-widest">
                Full-Stack Developer &amp; Digital Solutions Engineer
              </p>
            </motion.div>

            {/* Supporting Copy */}
            <motion.p
              variants={item}
              className="text-base sm:text-lg text-silver-400 max-w-xl font-normal leading-relaxed mb-8"
            >
              I design and develop modern websites, web applications, mobile
              experiences, and custom business systems—from concept to
              deployment.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={item}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto mb-10"
            >
              <a
                href="#projects"
                className="group relative w-full sm:w-auto px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-blush-500 to-blush-600 hover:from-blush-400 hover:to-blush-500 text-white shadow-glow-pink transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="relative z-10">Explore My Work</span>
                <ArrowDown className="w-4 h-4 relative z-10 transition-transform group-hover:translate-y-0.5" />
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
              </a>

              <a
                href="#contact"
                className="group w-full sm:w-auto px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 hover:border-blush-500/40 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Let's Build Something</span>
                <Send className="w-3.5 h-3.5 text-blush-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            {/* Proof Badges Strip */}
            <motion.div
              variants={item}
              className="pt-6 border-t border-white/[0.08] w-full max-w-xl"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
                {[
                  { title: 'MERN', sub: 'Full-Stack' },
                  { title: 'Laravel', sub: 'MVC & APIs' },
                  { title: 'Flutter', sub: 'Mobile Apps' },
                  { title: '.NET & SQL', sub: 'Enterprise' },
                ].map((badge) => (
                  <div
                    key={badge.title}
                    className="group p-2.5 rounded-lg bg-white/[0.02] border border-white/5 hover:border-blush-500/30 hover:bg-white/[0.04] transition-all duration-300 cursor-default hover:-translate-y-0.5"
                  >
                    <span className="block font-display font-bold text-white text-base group-hover:text-blush-300 transition-colors">
                      {badge.title}
                    </span>
                    <span className="text-[10px] font-mono text-silver-400 uppercase tracking-wider">
                      {badge.sub}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live Stats Row */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[10px] font-mono uppercase tracking-widest text-silver-400">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-blush-400" />
                  <span className="text-white font-bold">{liveCount}</span> Live
                  Deploys
                </span>
                <span className="hidden sm:inline text-silver-600">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span className="text-white font-bold">{totalCount}</span>{' '}
                  Projects
                </span>
                <span className="hidden sm:inline text-silver-600">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="w-3 h-3 text-emerald-400" />
                  <span className="text-white font-bold">{techCount}+</span>{' '}
                  Technologies
                </span>
              </div>

              {/* Social Connect */}
              <div className="mt-5 flex items-center justify-center lg:justify-start gap-3">
                <span className="text-[10px] font-mono uppercase text-silver-400/80 tracking-widest mr-1">
                  Connect:
                </span>
                {[
                  { href: PERSONAL_INFO.github, icon: Github, label: 'GitHub' },
                  {
                    href: PERSONAL_INFO.linkedin,
                    icon: Linkedin,
                    label: 'LinkedIn',
                  },
                  {
                    href: `mailto:${PERSONAL_INFO.email}`,
                    icon: Mail,
                    label: 'Email',
                  },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== 'Email' ? '_blank' : undefined}
                    rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                    className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-silver-400 hover:text-white hover:border-blush-500/40 hover:-translate-y-0.5 hover:shadow-glow-pink transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Avatar with mouse parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            {/* Glow halo */}
            <div className="absolute inset-0 m-auto w-[80%] h-[80%] rounded-full bg-blush-500/10 blur-[80px] pointer-events-none" />

            {/* Parallax wrapper */}
            <div
              ref={avatarWrapRef}
              onMouseMove={handleAvatarMove}
              onMouseLeave={handleAvatarLeave}
              className="relative transition-transform duration-300 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Avatar3D />
            </div>

            {/* Floating tag chips around avatar */}
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[10%] -left-2 sm:left-0 px-3 py-1.5 rounded-lg bg-dark-950/90 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-silver-300 shadow-xl"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block mr-1.5 align-middle animate-live-pulse" />
              Open to Work
            </motion.span>

            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 0.5,
              }}
              className="absolute bottom-[15%] -right-2 sm:right-0 px-3 py-1.5 rounded-lg bg-dark-950/90 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-silver-300 shadow-xl"
            >
              <MousePointer2 className="w-3 h-3 text-blush-400 inline mr-1 align-middle" />
              Karachi, PK
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-silver-400">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-blush-500 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
};