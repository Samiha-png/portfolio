import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, FolderGit2, Sparkles, MousePointer2 } from 'lucide-react';
import { PROJECTS as FALLBACK_PROJECTS, Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

type FilterKey = 'all' | 'mern' | 'laravel' | 'mobile' | 'enterprise' | 'design';

const FILTER_BUTTONS: { label: string; value: FilterKey }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'MERN Stack', value: 'mern' },
  { label: 'Laravel & PHP', value: 'laravel' },
  { label: 'Mobile Apps', value: 'mobile' },
  { label: 'ERP & Systems', value: 'enterprise' },
  { label: 'Design', value: 'design' },
];

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);

  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Fetch from Database & Map the data to keep your beautiful styling!
  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        if (data.projects && data.projects.length > 0) {
          const formattedProjects = data.projects.map((p: any, index: number) => {
            // Map categories to their specific gradients and badges
            const styles: Record<string, { gradient: string, badge: string, label: string }> = {
              mern: { gradient: 'from-cyan-600/25 via-blue-600/15 to-dark-950', badge: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30', label: 'Full-Stack MERN' },
              laravel: { gradient: 'from-amber-600/25 via-orange-600/15 to-dark-950', badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30', label: 'Laravel & PHP' },
              mobile: { gradient: 'from-rose-600/30 via-pink-600/15 to-dark-950', badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30', label: 'Mobile App' },
              enterprise: { gradient: 'from-purple-600/25 via-violet-600/15 to-dark-950', badge: 'text-purple-400 bg-purple-500/10 border-purple-500/30', label: 'Enterprise Systems' },
              design: { gradient: 'from-violet-600/25 via-purple-600/15 to-dark-950', badge: 'text-violet-400 bg-violet-500/10 border-violet-500/30', label: 'UI/UX Design' },
            };
            
            const style = styles[p.category] || styles.mern;

            return {
              ...p,
              id: p._id,
              num: String(index + 1).padStart(2, '0'),
              categoryLabel: style.label,
              initials: p.title.substring(0, 2).toUpperCase(),
              gradient: style.gradient,
              badgeColor: style.badge,
              problem: p.description,
              solution: p.description,
              results: p.tags || [],
            };
          });
          
          // Combine new DB projects with your original fallback projects
          setProjects([...formattedProjects, ...FALLBACK_PROJECTS]);
        }
      })
      .catch(console.error);
  }, []);

  const filteredProjects = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const liveCount = projects.filter((p) => p.liveUrl).length;

  const updateScrollState = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    setScrollProgress(progress);
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState);
    updateScrollState();
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState, filter]);

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>('[data-card]')?.offsetWidth ?? 640;
    el.scrollBy({ left: direction === 'right' ? cardWidth + 32 : -(cardWidth + 32), behavior: 'smooth' });
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
  }, [filter]);

  return (
    <section id="projects" className="relative py-28 bg-dark-900 overflow-hidden">
      {/* Ambient background layers */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-blush-500/[0.06] blur-[160px] pointer-events-none -z-10 orb-drift" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-cyan-500/[0.06] blur-[140px] pointer-events-none -z-10 orb-drift" style={{ animationDelay: '-5s' }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <div className="px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row md:items-end justify-between mb-14 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blush-400 animate-pulse" />
              <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">// 03 — Featured Case Studies</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[0.9]">
              Selected <span className="text-gradient-blush">Work</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0 md:text-right max-w-md">
            <p className="text-sm sm:text-base text-silver-400 font-normal leading-relaxed">
              Drag, click, and explore — production systems, client portals, and enterprise databases in 3D space.
            </p>
            <div className="mt-3 inline-flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-silver-400">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-blush-400" />
                <span className="text-white font-bold">{liveCount}</span> Live
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FolderGit2 className="w-3 h-3 text-cyan-400" />
                <span className="text-white font-bold">{projects.length}</span> Total
              </span>
            </div>
          </div>
        </div>

        {/* Filter Pills — 3D depth */}
        <div className="px-4 sm:px-6 lg:px-12 mb-10">
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 hide-scrollbar scene-3d">
            {FILTER_BUTTONS.map((btn) => {
              const isActive = filter === btn.value;
              return (
                <button
                  key={btn.value}
                  onClick={() => { setFilter(btn.value); }}
                  className={`pill-3d ${isActive ? 'active' : ''} relative shrink-0 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-blush-500 text-white border border-blush-400'
                      : 'bg-white/[0.03] text-silver-400 hover:text-white border border-white/10 hover:border-white/25'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Horizontal Scroll Carousel */}
        <div className="relative">
          {canScrollLeft && (
            <button onClick={() => scrollByCard('left')} className="absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-dark-900/90 backdrop-blur-xl border border-white/15 text-white hover:bg-blush-500 hover:border-blush-400 transition-all duration-300 shadow-2xl hover:scale-110 group">
              <ChevronLeft className="w-5 h-5 mx-auto transition-transform group-hover:-translate-x-0.5" />
            </button>
          )}

          {canScrollRight && (
            <button onClick={() => scrollByCard('right')} className="magnetic-pulse absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-dark-900/90 backdrop-blur-xl border border-white/15 text-white hover:bg-blush-500 hover:border-blush-400 transition-all duration-300 shadow-2xl hover:scale-110 group">
              <ChevronRight className="w-5 h-5 mx-auto transition-transform group-hover:translate-x-0.5" />
            </button>
          )}

          <div ref={scrollRef} className="scene-3d flex gap-8 overflow-x-auto snap-x-mandatory hide-scrollbar px-4 sm:px-6 lg:px-12 py-10">
            {filteredProjects.map((project, index) => (
              <div key={project.id} data-card>
                <ProjectCard project={project} index={index} onOpenModal={(p) => setSelectedProject(p)} />
              </div>
            ))}
            <div className="shrink-0 w-4 sm:w-8 lg:w-12" aria-hidden />
          </div>

          {/* Hint text */}
          <div className="px-4 sm:px-6 lg:px-12 mt-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-silver-500">
              <MousePointer2 className="w-3 h-3" />
              Drag to explore · Hover to tilt
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-silver-500">
              {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="px-4 sm:px-6 lg:px-12 mt-6">
            <div className="relative h-0.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
              <div className="scroll-progress absolute inset-y-0 left-0 w-full" style={{ transform: `scaleX(${Math.max(scrollProgress, 0.05)})` }} />
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};