import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Workflow, Code2, Server, Check } from 'lucide-react';
import { capabilities } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Bot,
  Workflow,
  Code2,
  Server
};

export const Capabilities: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header — Top pill badge removed as requested */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            What I Can <span className="text-gradient-purple-cyan">Architect &amp; Build</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            Engineering capabilities designed to save operational time, automate complex workflows, and deliver responsive digital products.
          </motion.p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = iconMap[cap.icon] || Bot;

            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard
                  maxTilt={8}
                  className="glass-panel hover:glass-panel-glow p-8 rounded-3xl group flex flex-col justify-between h-full"
                  dataCursor="card"
                  dataCursorText="BUILD"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 dark:from-purple-600/20 dark:to-cyan-500/20 border border-purple-300 dark:border-purple-500/30 group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 text-purple-600 dark:text-cyan-300" />
                      </div>
                      <span className="text-xs font-mono text-purple-600 dark:text-purple-400 font-semibold">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                      {cap.title}
                    </h3>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                      {cap.description}
                    </p>

                    <div className="mt-6 space-y-2.5">
                      {cap.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                          <div className="p-0.5 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs font-mono text-slate-500 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                    <span>Discuss implementation</span>
                    <span>→</span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
