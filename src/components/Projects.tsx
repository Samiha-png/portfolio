import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'mern' | 'laravel' | 'mobile' | 'enterprise'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filterButtons = [
    { label: 'All Projects', value: 'all' },
    { label: 'MERN Stack', value: 'mern' },
    { label: 'Laravel & PHP', value: 'laravel' },
    { label: 'Mobile Apps', value: 'mobile' },
    { label: 'ERP & Systems', value: 'enterprise' },
  ];

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  // If on 'all' and not expanded, show only first 4 projects
  const displayedProjects = (filter === 'all' && !showAll)
    ? filteredProjects.slice(0, 4)
    : filteredProjects;

  const hasMoreProjects = filter === 'all' && filteredProjects.length > 4;

  const handleFilterChange = (val: 'all' | 'mern' | 'laravel' | 'mobile' | 'enterprise') => {
    setFilter(val);
    setShowAll(false); // Reset expansion on filter switch
  };

  return (
    <section id="projects" className="relative py-28 bg-dark-900 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blush-500/5 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
              <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">
                // 03 — Featured Case Studies
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight">
              Selected <span className="text-gradient-blush">Work</span>
            </h2>
          </div>

          <p className="mt-4 md:mt-0 text-sm sm:text-base text-silver-400 max-w-md font-normal leading-relaxed">
            Curated production systems, client portals, mobile applications, and enterprise databases.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => handleFilterChange(btn.value as any)}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${
                filter === btn.value
                  ? 'bg-blush-500 text-white shadow-glow-pink border border-blush-400'
                  : 'bg-white/[0.03] text-silver-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Showcase Grid */}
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

        {/* Load More Projects Action Button */}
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
                  : `Explore More Projects (${filteredProjects.length - 4} More)`}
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

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
