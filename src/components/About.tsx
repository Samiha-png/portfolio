import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, Smartphone, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-28 bg-dark-900 overflow-hidden">
      {/* Ambient background orbs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-blush-500/5 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-icy-500/5 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blush-400"></span>
            <span className="text-xs font-mono font-medium text-silver-200 uppercase tracking-widest">
              // 01 — Profile & Mindset
            </span>
          </div>

          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mb-6">
            <span className="text-gradient-silver">About</span>{' '}
            <span className="text-gradient-blush">Me</span>
          </h2>

          <p className="text-base sm:text-lg text-silver-400 leading-relaxed font-normal">
            I am a software developer with a practical, end-to-end mindset. Rather than treating frontend, backend, or mobile as isolated silos, I design and build complete digital systems where user interfaces, API gateways, database schemas, and deployment pipelines connect seamlessly.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Interactive Terminal Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 glass-panel rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Terminal Top Bar */}
            <div className="px-5 py-3.5 bg-dark-950/80 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <span className="text-xs font-mono text-silver-400/80 flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-blush-400" />
                samiha_developer.ts
              </span>
              <div className="w-12"></div>
            </div>

            {/* Code Content */}
            <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-silver-200">
              <div className="text-silver-400/60">// Profile Configuration</div>
              <div>
                <span className="text-fuchsia-400">const</span>{' '}
                <span className="text-blush-400">engineer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-silver-400">name:</span>{' '}
                <span className="text-emerald-300">"{PERSONAL_INFO.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-silver-400">role:</span>{' '}
                <span className="text-emerald-300">"{PERSONAL_INFO.role}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-silver-400">specializations:</span> [
              </div>
              <div className="pl-8 text-cyan-300">
                "MERN Stack (React, Node, Express, MongoDB)",<br />
                "Backend Architecture (Laravel, PHP, .NET Core)",<br />
                "Cross-Platform Mobile (Flutter, Dart, Firebase)",<br />
                "Relational Databases (MySQL, SQL Server)"
              </div>
              <div className="pl-4">],</div>
              <div className="pl-4">
                <span className="text-silver-400">approach:</span>{' '}
                <span className="text-amber-300">"Build complete, robust, tested systems."</span>,
              </div>
              <div className="pl-4">
                <span className="text-silver-400">status:</span>{' '}
                <span className="text-emerald-400">"{PERSONAL_INFO.status}"</span>
              </div>
              <div>&#125;;</div>
              <div className="mt-4 text-silver-400/60">// Architecture Rule</div>
              <div>
                <span className="text-fuchsia-400">function</span>{' '}
                <span className="text-cyan-400">createSolution</span>(requirements) &#123;
              </div>
              <div className="pl-4 text-silver-300">
                <span className="text-fuchsia-400">return</span> requirements.<span className="text-blush-400">transform</span>(&#123;
                <br />
                &nbsp;&nbsp;clarity: <span className="text-amber-300">true</span>,
                <br />
                &nbsp;&nbsp;cleanCode: <span className="text-amber-300">true</span>,
                <br />
                &nbsp;&nbsp;realWorldImpact: <span className="text-emerald-400">100</span>
                <br />
                &#125;);
              </div>
              <div>&#125;</div>
            </div>
          </motion.div>

          {/* Right Column: Key Focus Areas */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Card 1 */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-blush-500/10 border border-blush-500/20 flex items-center justify-center text-blush-400 mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Modern Frontend</h3>
              <p className="text-xs text-silver-400 leading-relaxed font-normal">
                Crafting responsive, fluid web interfaces using React, JavaScript/TypeScript, and modern utility CSS.
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Server & APIs</h3>
              <p className="text-xs text-silver-400 leading-relaxed font-normal">
                Scalable backend logic in Node.js, Express, Laravel (PHP), and .NET Core with secure JWT authentication.
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Mobile Apps</h3>
              <p className="text-xs text-silver-400 leading-relaxed font-normal">
                Cross-platform iOS and Android apps with Flutter, Dart, Firebase Firestore real-time synchronization, and Maps APIs.
              </p>
            </div>

            {/* Card 4 */}
            <div className="glass-panel glass-panel-hover p-6 rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-2">Data & Storage</h3>
              <p className="text-xs text-silver-400 leading-relaxed font-normal">
                Structured and unstructured data with MongoDB Atlas, MySQL, and SQL Server with normalized relational designs.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
