import React from 'react';
import { ArrowUpRight, ExternalLink, Github, Figma, CheckCircle2 } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onOpenModal }) => {
  const hasLive = !!project.liveUrl;
  const hasFigma = !!project.figmaUrl;
  const hasRepo = !!project.repoUrl;

  return (
    <article
      className={`tilt-card animate-shimmer relative overflow-hidden rounded-3xl glass-panel glass-panel-hover animate-fade-up group`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {/* Gradient wash background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} pointer-events-none`} />

      {/* Live badge — top right */}
      {hasLive && (
        <span className="absolute top-5 right-5 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blush-500/15 backdrop-blur-md border border-blush-500/40 text-[10px] font-mono font-bold uppercase tracking-widest text-blush-200">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex w-full h-full rounded-full bg-blush-400 animate-live-ring" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-blush-400 animate-live-pulse" />
          </span>
          Live
        </span>
      )}

      <div className="relative p-7 sm:p-9 flex flex-col gap-6">
        {/* Header row: initials block + meta */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 sm:gap-5">
            <div
              className={`shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border backdrop-blur-md flex items-center justify-center font-display font-black text-lg sm:text-xl tracking-tight ${project.badgeColor} transition-transform duration-500 group-hover:scale-105 group-hover:rotate-1`}
            >
              {project.initials}
            </div>
            <div className="min-w-0">
              <span
                className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-widest border ${project.badgeColor} mb-2`}
              >
                {project.categoryLabel}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                {project.title}
              </h3>
            </div>
          </div>
          <span className="hidden sm:block font-mono text-[11px] font-medium text-silver-500 tracking-widest pt-1">
            / {project.num}
          </span>
        </div>

        {/* Problem / Solution */}
        <div className="space-y-3 text-sm leading-relaxed">
          <p className="text-silver-400">
            <span className="text-blush-400 font-mono text-[11px] uppercase tracking-widest mr-2">
              // Problem
            </span>
            {project.problem}
          </p>
          <p className="text-silver-300">
            <span className="text-cyan-400 font-mono text-[11px] uppercase tracking-widest mr-2">
              // Solution
            </span>
            {project.solution}
          </p>
        </div>

        {/* Key results — collapsed to 2 rows on small screens */}
        <ul className="grid sm:grid-cols-2 gap-2">
          {project.results.slice(0, 4).map((r, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-[13px] text-silver-400 leading-snug"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
              <span>{r}</span>
            </li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/[0.04] text-silver-300 border border-white/10 hover:border-blush-500/40 hover:text-white transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/[0.06]">
          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blush-500 hover:bg-blush-400 text-white text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 shadow-glow-pink hover:-translate-y-0.5"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}

          {hasFigma && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-500/10 hover:bg-violet-500/20 text-violet-200 border border-violet-500/30 hover:border-violet-400/60 text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
            >
              <Figma className="w-3.5 h-3.5" />
              Prototype
            </a>
          )}

          {hasRepo && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-silver-300 hover:text-white border border-white/10 hover:border-white/25 text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}

          <button
            onClick={() => onOpenModal(project)}
            className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] text-silver-200 hover:text-white border border-white/10 hover:border-blush-500/40 text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 group/btn"
          >
            Case Study
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};