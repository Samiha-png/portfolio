import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Github,
  Figma,
  CheckCircle,
  Layers,
  Sparkles,
  Terminal,
  Zap,
  Calendar,
  Cpu,
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLive = !!project.liveUrl;
  const hasFigma = !!project.figmaUrl;
  const hasRepo = !!project.repoUrl;

  // Mouse-track 3D tilt on the initials banner
  const handleBannerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = bannerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * 4;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4;
    el.style.transform = `perspective(1200px) rotateX(${-rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  const handleBannerLeave = () => {
    const el = bannerRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl -z-10"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl bg-dark-900/95 scrollbar-none noise-overlay"
        >
          {/* Decorative top gradient line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blush-500/60 to-transparent" />

          {/* Corner brackets */}
          <span className="absolute top-3 left-3 w-5 h-5 border-l-2 border-t-2 border-white/20 rounded-tl-md pointer-events-none" />
          <span className="absolute bottom-3 right-3 w-5 h-5 border-r-2 border-b-2 border-white/20 rounded-br-md pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2.5 rounded-full bg-white/5 hover:bg-blush-500/20 text-silver-300 hover:text-white transition-all duration-300 hover:rotate-90 hover:border hover:border-blush-500/40 z-20"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.4 }}
            className="relative z-10 mb-6"
          >
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span
                className={`font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border ${project.badgeColor}`}
              >
                {project.categoryLabel}
              </span>
              <span className="text-xs font-mono text-silver-400">
                Project #{project.num}
              </span>
              {hasLive && (
                <span className="inline-flex items-center gap-1.5 ml-auto px-2.5 py-1 rounded-full bg-blush-500/15 border border-blush-500/40 text-[10px] font-mono font-bold uppercase tracking-widest text-blush-200">
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="absolute inline-flex w-full h-full rounded-full bg-blush-400 animate-live-ring" />
                    <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-blush-400 animate-live-pulse" />
                  </span>
                  Live
                </span>
              )}
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              {project.title}
            </h3>
          </motion.div>

          {/* Initials Banner — now with mouse-tracked tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="scene-3d mb-8"
          >
            <div
              ref={bannerRef}
              onMouseMove={handleBannerMove}
              onMouseLeave={handleBannerLeave}
              className={`relative h-44 sm:h-52 rounded-2xl overflow-hidden bg-gradient-to-br ${project.gradient} border border-white/10 flex items-center justify-center select-none transition-transform duration-200 ease-out`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Background dot grid */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Spotlight following cursor */}
              <div
                className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.1), transparent 40%)',
                }}
              />

              {/* SYS tag */}
              <div className="absolute top-4 left-4 font-mono text-xs text-white/70 bg-dark-950/80 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 backdrop-blur-md">
                <Terminal className="w-3 h-3 text-blush-400" />
                <span>SYS.{project.id.toUpperCase()}</span>
              </div>

              {/* Corner brackets */}
              <span className="absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-white/30 rounded-tr-md" />
              <span className="absolute bottom-3 left-3 w-4 h-4 border-l-2 border-b-2 border-white/30 rounded-bl-md" />

              {/* Initials */}
              <span className="relative font-display font-black text-7xl sm:text-8xl tracking-tighter text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] text-gradient-silver">
                {project.initials}
              </span>
            </div>
          </motion.div>

          {/* Quick Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.4 }}
            className="grid grid-cols-3 gap-2 mb-6 relative z-10"
          >
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <Cpu className="w-3.5 h-3.5 text-blush-400 mx-auto mb-1" />
              <p className="text-[10px] font-mono uppercase tracking-widest text-silver-500 mb-0.5">
                Tech
              </p>
              <p className="font-display font-bold text-white text-sm">
                {project.tags.length} Stack
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <Zap className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-1" />
              <p className="text-[10px] font-mono uppercase tracking-widest text-silver-500 mb-0.5">
                Highlights
              </p>
              <p className="font-display font-bold text-white text-sm">
                {project.results.length} Wins
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <Calendar className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-1" />
              <p className="text-[10px] font-mono uppercase tracking-widest text-silver-500 mb-0.5">
                Status
              </p>
              <p className="font-display font-bold text-white text-sm">
                {hasLive ? 'Live' : 'Archived'}
              </p>
            </div>
          </motion.div>

          {/* Two Column Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-silver-400 mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  The Problem Solved
                </h4>
                <p className="text-sm sm:text-base text-silver-300 leading-relaxed font-normal">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-silver-400 mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Architectural Solution
                </h4>
                <p className="text-sm sm:text-base text-silver-300 leading-relaxed font-normal">
                  {project.solution}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-silver-400 mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blush-400" />
                  Technologies Applied
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.04, duration: 0.25 }}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-silver-200 hover:border-blush-500/40 hover:text-white hover:-translate-y-0.5 transition-all cursor-default"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-5 glass-panel p-6 rounded-2xl border border-white/10 bg-dark-950/60 relative overflow-hidden">
              {/* Ambient glow */}
              <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-blush-500/10 blur-3xl pointer-events-none" />

              <h4 className="relative text-xs font-mono font-bold uppercase tracking-widest text-white mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blush-400" />
                Key Highlights
              </h4>
              <ul className="relative space-y-3 mb-6">
                {project.results.map((res, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + idx * 0.05, duration: 0.3 }}
                    className="flex items-start gap-2.5 text-xs text-silver-300"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </motion.li>
                ))}
              </ul>

              {/* Links */}
              <div className="relative pt-4 border-t border-white/10 flex flex-col gap-2.5">
                {hasLive && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-full py-2.5 rounded-xl text-xs font-display font-bold tracking-wider uppercase bg-blush-500 hover:bg-blush-400 text-white shadow-glow-pink flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
                  >
                    <ExternalLink className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">View Live Demo</span>
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                  </a>
                )}

                {hasFigma && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full py-2.5 rounded-xl text-xs font-display font-bold tracking-wider uppercase bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 border border-violet-500/40 hover:border-violet-400/70 flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Figma className="w-3.5 h-3.5" />
                    <span>Open Prototype</span>
                  </a>
                )}

                {hasRepo && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full py-2.5 rounded-xl text-xs font-display font-bold tracking-wider uppercase bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10 hover:border-white/25 flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Footer meta strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="relative z-10 mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-silver-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-blush-400/70" />
              {project.id}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {hasLive ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-live-pulse" />
                  Deployed &amp; Live
                </>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-silver-500" />
                  Case Study
                </>
              )}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};