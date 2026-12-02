import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FolderGit2, Sparkles } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

type FilterKey = 'all' | 'mern' | 'laravel' | 'mobile' | 'enterprise' | 'design';

const INITIAL_COUNT = 6;

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filterButtons: { label: string; value: FilterKey }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'MERN Stack', value: 'mern' },
    { label: 'Laravel & PHP', value: 'laravel' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'ERP & Systems', value: 'enterprise' },
    { label: 'Design', value: 'design' },
  ];

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const displayedProjects =
    filter === 'all' && !showAll
      ? filteredProjects.slice(0, INITIAL_COUNT)
      : filteredProjects;

  const hasMoreProjects = filter === 'all' && filteredProjects.length > INITIAL_COUNT;

  const handleFilterChange = (val: FilterKey) => {
    setFilter(val);
    setShowAll(false);
  };

  const liveCount = PROJECTS.filter((p) => p.liveUrl).length;

  return (
    <section id="projects" className="relative py-28 bg-dark-900 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blush-500/5 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blush-400 animate-pulse" />
              <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">
                // 03 — Featured Case Studies
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight">
              Selected <span className="text-gradient-blush">Work</span>
            </h2>
          </div>

          <div className="mt-4 md:mt-0 md:text-right max-w-md">
            <p className="text-sm sm:text-base text-silver-400 font-normal leading-relaxed">
              Curated production systems, client portals, mobile applications, and enterprise databases.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-blush-300/90">
              <Sparkles className="w-3 h-3" />
              {liveCount} live deployments &amp; counting
            </p>
          </div>
        </div>

        {/* Filter pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {filterButtons.map((btn) => {
            const isActive = filter === btn.value;
            return (
              <button
                key={btn.value}
                onClick={() => handleFilterChange(btn.value)}
                className={`relative px-4 sm:px-5 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? 'bg-blush-500 text-white border border-blush-400 animate-pill-glow'
                    : 'pill-underline bg-white/[0.03] text-silver-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-8">
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenModal={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Load more */}
        {hasMoreProjects && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 hover:border-blush-500/40 backdrop-blur-md text-xs font-display font-bold uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-glow-pink transform hover:-translate-y-0.5 group"
            >
              <FolderGit2 className="w-4 h-4 text-blush-400 group-hover:scale-110 transition-transform" />
              <span>
                {showAll
                  ? 'Show Fewer Projects'
                  : `Explore More Projects (${filteredProjects.length - INITIAL_COUNT} More)`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-silver-400 group-hover:text-white transition-colors" />
              ) : (
                <ChevronDown className="w-4 h-4 text-silver-400 group-hover:text-white transition-colors" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};