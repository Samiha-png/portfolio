import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Send, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Avatar3D } from './Avatar3D';

export const Hero: React.FC = () => {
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
            maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, #000 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Atmospheric Top Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-b from-blush-500/10 via-fuchsia-600/5 to-transparent blur-[120px] pointer-events-none -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blush-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blush-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-silver-200 tracking-wide">
                Available for New Challenges
              </span>
            </div>

            {/* Main Heading: Kanit font */}
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.92] text-white uppercase mb-4">
              <span className="text-gradient-silver">Hi, I'm</span>{' '}
              <span className="text-gradient-blush">Samiha</span>
            </h1>

            {/* Supporting Headline */}
            <div className="flex items-center gap-2 mb-6">
              <Terminal className="w-4 h-4 text-blush-400 hidden sm:inline" />
              <p className="font-mono text-xs sm:text-sm md:text-base font-semibold text-silver-200 uppercase tracking-widest">
                Full-Stack Developer & Digital Solutions Engineer
              </p>
            </div>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-silver-400 max-w-xl font-normal leading-relaxed mb-8">
              I design and develop modern websites, web applications, mobile experiences, and custom business systems—from concept to deployment.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto mb-10">
              <a
                href="#projects"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-blush-500 to-blush-600 hover:from-blush-400 hover:to-blush-500 text-white shadow-glow-pink transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 backdrop-blur-md transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Let's Build Something</span>
                <Send className="w-3.5 h-3.5 text-blush-400" />
              </a>
            </div>

            {/* Proof Badges Strip */}
            <div className="pt-6 border-t border-white/[0.08] w-full max-w-xl">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
                <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="block font-display font-bold text-white text-base">MERN</span>
                  <span className="text-[10px] font-mono text-silver-400 uppercase tracking-wider">Full-Stack</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="block font-display font-bold text-white text-base">Laravel</span>
                  <span className="text-[10px] font-mono text-silver-400 uppercase tracking-wider">MVC & APIs</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="block font-display font-bold text-white text-base">Flutter</span>
                  <span className="text-[10px] font-mono text-silver-400 uppercase tracking-wider">Mobile Apps</span>
                </div>
                <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                  <span className="block font-display font-bold text-white text-base">.NET & SQL</span>
                  <span className="text-[10px] font-mono text-silver-400 uppercase tracking-wider">Enterprise</span>
                </div>
              </div>

              {/* Verified Social Connect */}
              <div className="mt-5 flex items-center justify-center lg:justify-start gap-3">
                <span className="text-[10px] font-mono uppercase text-silver-400/80 tracking-widest mr-1">
                  Connect:
                </span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-silver-400 hover:text-white hover:border-blush-500/40 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-silver-400 hover:text-white hover:border-blush-500/40 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-silver-400 hover:text-white hover:border-blush-500/40 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: 3D Female Developer Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <Avatar3D />
          </motion.div>

        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono uppercase tracking-widest text-silver-400">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-blush-500 to-transparent animate-pulse" />
      </div>
    </section>
  );
};
