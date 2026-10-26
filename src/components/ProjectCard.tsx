import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink, Eye, Terminal } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-blush-500/40 transition-all duration-500 bg-dark-850/90 shadow-xl hover:shadow-glow-pink"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
        
        {/* Left: Premium 3D Initials Typography Cover */}
        <div
          onClick={() => onOpenModal(project)}
          className={`lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[220px] sm:min-h-[260px] overflow-hidden cursor-pointer bg-gradient-to-br ${project.gradient} border-b lg:border-b-0 lg:border-r border-white/10 flex items-center justify-center select-none`}
        >
          {/* Subtle Background Geometric Grid */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Atmospheric Radial Glow */}
          <div className="absolute w-40 h-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />

          {/* Top Left Project Index */}
          <div className="absolute top-4 left-4 font-mono text-xs font-bold text-white/80 bg-dark-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
            <span>#{project.num}</span>
          </div>

          {/* Top Right Code Pill */}
          <div className="absolute top-4 right-4 text-[10px] font-mono text-silver-400/80 bg-white/[0.04] backdrop-blur-md px-2.5 py-1 rounded-md border border-white/5 flex items-center gap-1">
            <Terminal className="w-3 h-3 text-silver-400" />
            <span>SYS.{project.id.toUpperCase().slice(0, 4)}</span>
          </div>

          {/* Central 3D Monogram Initials */}
          <div className="relative z-10 flex flex-col items-center justify-center transition-transform duration-500 group-hover:scale-105">
            <span className="font-display font-black text-6xl sm:text-7xl lg:text-8xl tracking-tighter text-white drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] text-gradient-silver group-hover:text-gradient-blush transition-all">
              {project.initials}
            </span>
            <span className="text-[11px] font-mono font-bold tracking-widest text-silver-300 uppercase mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
              {project.categoryLabel}
            </span>
          </div>

          {/* Hover Overlay with View Case Study */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm bg-black/50 z-20">
            <span className="px-5 py-2.5 rounded-full bg-blush-500 text-white font-display text-xs font-bold uppercase tracking-wider shadow-glow-pink flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <Eye className="w-4 h-4" />
              View Case Study
            </span>
          </div>
        </div>

        {/* Right: Project Details & Actions */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Category Header */}
            <div className="flex items-center justify-between mb-3">
              <span className={`text-[11px] font-mono font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-md border ${project.badgeColor}`}>
                {project.categoryLabel}
              </span>
              <button
                onClick={() => onOpenModal(project)}
                className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-blush-500 group-hover:text-white flex items-center justify-center text-silver-400 transition-all duration-300"
                aria-label="View case study"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Title */}
            <h3
              onClick={() => onOpenModal(project)}
              className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-silver-100 transition-colors cursor-pointer mb-3 tracking-tight"
            >
              {project.title}
            </h3>

            {/* Problem Solved */}
            <p className="text-xs sm:text-sm text-silver-400 leading-relaxed font-normal mb-5 line-clamp-3">
              {project.problem}
            </p>

            {/* Technology Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-silver-300 border border-white/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 flex-wrap">
            <button
              onClick={() => onOpenModal(project)}
              className="text-xs font-mono font-semibold text-silver-200 hover:text-blush-400 transition-colors flex items-center gap-1.5"
            >
              <span>Explore Architecture & Solution</span>
              <span className="text-blush-500">→</span>
            </button>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-white/[0.06] hover:bg-blush-500 hover:text-white text-silver-200 border border-white/10 transition-all flex items-center gap-1.5"
                >
                  <span>Live</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 flex items-center justify-center text-silver-400 hover:text-white transition-colors"
                  aria-label="GitHub Repository"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

        </div>

      </div>
    </motion.div>
  );
};
