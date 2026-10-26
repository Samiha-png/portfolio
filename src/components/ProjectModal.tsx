import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle, Layers, Sparkles, Terminal } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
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
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-6 sm:p-8 md:p-10 border border-white/15 shadow-2xl bg-dark-900/95"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-silver-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className={`font-mono text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border ${project.badgeColor}`}>
                {project.categoryLabel}
              </span>
              <span className="text-xs font-mono text-silver-400">
                Project #{project.num}
              </span>
            </div>
            <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          {/* Initials Banner Cover */}
          <div className={`relative h-44 sm:h-52 rounded-2xl overflow-hidden mb-8 bg-gradient-to-br ${project.gradient} border border-white/10 flex items-center justify-center select-none`}>
            {/* Background grid */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="absolute top-4 left-4 font-mono text-xs text-white/70 bg-dark-950/80 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
              <Terminal className="w-3 h-3 text-blush-400" />
              <span>SYS.{project.id.toUpperCase()}</span>
            </div>
            <span className="font-display font-black text-7xl sm:text-8xl tracking-tighter text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] text-gradient-silver">
              {project.initials}
            </span>
          </div>

          {/* Two Column Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Challenge & Solution */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-silver-400 mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
                  The Problem Solved
                </h4>
                <p className="text-sm sm:text-base text-silver-300 leading-relaxed font-normal">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-silver-400 mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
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
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-white/[0.04] border border-white/10 text-silver-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Key Deliverables & Actions */}
            <div className="md:col-span-5 glass-panel p-6 rounded-2xl border border-white/10 bg-dark-950/60">
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white mb-4 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blush-400" />
                Key Highlights
              </h4>
              <ul className="space-y-3 mb-6">
                {project.results.map((res, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-silver-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>

              {/* Links */}
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-blush-500 hover:bg-blush-600 text-white shadow-glow-pink flex items-center justify-center gap-2 transition-all"
                  >
                    <span>View Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/10 flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Source Repository</span>
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
