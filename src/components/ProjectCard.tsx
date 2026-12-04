import React, { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Figma, CheckCircle2 } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenModal,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const hasLive = !!project.liveUrl;
  const hasFigma = !!project.figmaUrl;
  const hasRepo = !!project.repoUrl;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rx = ((y - centerY) / centerY) * 8;
    const ry = ((x - centerX) / centerX) * 8;

    card.style.setProperty('--rx', `${ry}`);
    card.style.setProperty('--ry', `${rx}`);
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--rx', '0');
    card.style.setProperty('--ry', '0');
    setIsHovering(false);
  };

  return (
    <div className="scene-3d snap-start-always shrink-0 w-[85vw] sm:w-[70vw] lg:w-[640px]">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovering(true)}
        className="card-3d noise-overlay relative rounded-3xl overflow-hidden glass-panel border border-white/10 group cursor-pointer"
        style={{
          background: `linear-gradient(135deg, rgba(18,18,22,0.9), rgba(12,12,12,0.95))`,
          animationDelay: `${index * 80}ms`,
        }}
        onClick={() => onOpenModal(project)}
      >
        {/* Gradient wash */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-70 pointer-events-none`}
        />

        {/* Cursor spotlight */}
        <div className="card-spotlight" />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between px-6 pt-5 pb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold text-silver-500 tracking-widest">
              / {project.num}
            </span>
            <span
              className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-widest border ${project.badgeColor}`}
            >
              {project.categoryLabel}
            </span>
          </div>
          {hasLive && (
            <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-blush-500/15 border border-blush-500/40 text-[9px] font-mono font-bold uppercase tracking-widest text-blush-200">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inline-flex w-full h-full rounded-full bg-blush-400 animate-live-ring" />
                <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-blush-400 animate-live-pulse" />
              </span>
              Live
            </span>
          )}
        </div>

        {/* Main content */}
        <div className="relative z-10 p-6 sm:p-8">
          {/* Initials with parallax depth */}
          <div
            className="parallax-layer mb-4"
            style={{ '--z': isHovering ? '40px' : '0px' } as React.CSSProperties}
          >
            <span className="font-display font-black text-6xl sm:text-7xl tracking-tighter text-gradient-silver leading-none">
              {project.initials}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight mb-3 group-hover:text-gradient-blush transition-all duration-500">
            {project.title}
          </h3>

          {/* Solution snippet */}
          <p className="text-sm text-silver-400 leading-relaxed mb-6 line-clamp-2">
            {project.solution}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.slice(0, 5).map((tag, i) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/[0.04] text-silver-300 border border-white/10 transition-all duration-300 group-hover:border-blush-500/30 group-hover:text-white"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 5 && (
              <span className="px-2.5 py-1 rounded-md text-[10px] font-mono text-silver-500">
                +{project.tags.length - 5}
              </span>
            )}
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-2">
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blush-500 hover:bg-blush-400 text-white text-[10px] font-display font-bold uppercase tracking-wider shadow-glow-pink transition-all hover:-translate-y-0.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  Live
                </a>
              )}
              {hasFigma && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 border border-violet-500/40 text-[10px] font-display font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5"
                >
                  <Figma className="w-3 h-3" />
                  Proto
                </a>
              )}
              {hasRepo && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-silver-300 hover:text-white border border-white/10 text-[10px] font-display font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5"
                >
                  <Github className="w-3 h-3" />
                  Code
                </a>
              )}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal(project);
              }}
              className="group/btn inline-flex items-center gap-1.5 text-[10px] font-display font-bold uppercase tracking-wider text-silver-300 hover:text-blush-300 transition-colors"
            >
              Case Study
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Corner brackets */}
        <span className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-white/20 rounded-tl-md pointer-events-none group-hover:border-blush-400/60 transition-colors" />
        <span className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-white/20 rounded-br-md pointer-events-none group-hover:border-blush-400/60 transition-colors" />
      </div>
    </div>
  );
};