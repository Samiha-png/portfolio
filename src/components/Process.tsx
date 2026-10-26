import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-28 bg-dark-900 border-t border-white/[0.06] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
            <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">
              // 05 — Engineering Workflow
            </span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight">
            The <span className="text-gradient-blush">Process</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-silver-400 font-normal leading-relaxed">
            A disciplined, outcome-focused methodology from initial blueprint to final live launch.
          </p>
        </div>

        {/* 4 Process Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative glass-panel p-8 rounded-3xl border border-white/10 hover:border-blush-500/30 transition-all duration-300 group"
            >
              <div className="font-mono text-5xl font-black text-white/10 group-hover:text-blush-500/30 transition-colors mb-4">
                {step.num}
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-blush-400 transition-colors mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-silver-400 leading-relaxed font-normal">
                {step.description}
              </p>

              {/* Connecting Dot Indicator */}
              <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-white/20 group-hover:bg-blush-400 group-hover:shadow-glow-pink transition-all"></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
