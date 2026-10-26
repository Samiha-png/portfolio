import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export const Services: React.FC = () => {
  return (
    <section
      id="services"
      className="relative bg-ivory-100 text-zinc-900 pt-24 pb-28 rounded-t-[48px] sm:rounded-t-[64px] shadow-[0_-30px_60px_rgba(0,0,0,0.5)] z-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-zinc-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/80 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blush-600"></span>
              <span className="text-xs font-mono font-semibold text-zinc-700 uppercase tracking-widest">
                // 02 — Capabilities & Services
              </span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-zinc-950 uppercase tracking-tight">
              Services & <span className="text-blush-600">Expertise</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm md:text-base text-zinc-600 max-w-md font-normal leading-relaxed">
            Delivering practical, high-caliber software engineering from initial user flow to production deployment.
          </p>
        </div>

        {/* 5 Distinct Service Rows */}
        <div className="divide-y divide-zinc-200">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="py-10 md:py-14 group hover:bg-white/80 transition-all duration-300 rounded-2xl px-4 sm:px-6 -mx-4 sm:-mx-6"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                
                {/* Number & Title */}
                <div className="lg:col-span-5 flex items-start gap-6">
                  <span className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-300 group-hover:text-blush-500 transition-colors duration-300">
                    {service.num}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-zinc-950 group-hover:text-blush-600 transition-colors duration-300 tracking-tight">
                      {service.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-1.5 text-xs font-mono text-zinc-500">
                      <span>Production Ready</span>
                      <span>•</span>
                      <span>Custom Built</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-sm md:text-base text-zinc-600 font-normal leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables Pills */}
                <div className="lg:col-span-3 flex flex-wrap gap-2 items-center">
                  {service.deliverables.map((item, dIndex) => (
                    <span
                      key={dIndex}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-zinc-200/70 group-hover:bg-zinc-100 text-zinc-800 border border-zinc-300/50 transition-colors"
                    >
                      <CheckCircle2 className="w-3 h-3 text-blush-600" />
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout in Services */}
        <div className="mt-16 p-8 rounded-3xl bg-zinc-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h4 className="font-display font-bold text-2xl tracking-tight">
              Have a tailored project or specific technology stack?
            </h4>
            <p className="text-sm text-silver-400 mt-1">
              Let's discuss your timeline, technical architecture, and deployment needs.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase bg-blush-500 hover:bg-blush-600 text-white shadow-glow-pink transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <span>Start Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
