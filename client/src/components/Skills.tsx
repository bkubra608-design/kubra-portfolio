import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Cpu,
  Zap,
  Workflow,
  Network,
  GitMerge,
  Share2,
  Code2,
  Terminal,
  Palette,
  Layout,
  Server,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Bot,
  Cpu,
  Sparkles,
  Zap,
  Workflow,
  Network,
  GitMerge,
  Share2,
  Code2,
  Terminal,
  Palette,
  Layout,
  Server,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === activeTab);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            Skills &amp; <span className="text-gradient-purple-cyan">Technologies</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            An authentic showcase of technologies I have trained on and actively build with. No arbitrary percentage bars — just real capability and continuous progression.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
              activeTab === 'all'
                ? 'bg-purple-600 text-white shadow-glow-purple font-semibold'
                : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white hover:border-purple-500/30'
            }`}
          >
            All Disciplines
          </button>
          
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                activeTab === category.id
                  ? 'bg-purple-600 text-white shadow-glow-purple font-semibold'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white hover:border-purple-500/30'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="space-y-12">
          <AnimatePresence mode="wait">
            {filteredCategories.map((cat) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-slate-200 dark:border-white/10 pb-3">
                  <div>
                    <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-sans mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-purple-600 dark:text-purple-400 mt-1 sm:mt-0 font-semibold">
                    {cat.skills.length} core competencies
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {cat.skills.map((skill, idx) => {
                    const IconComponent = iconMap[skill.iconName] || Layers;
                    
                    return (
                      <TiltCard
                        key={idx}
                        maxTilt={12}
                        className="glass-panel hover:glass-panel-glow p-5 rounded-2xl group flex flex-col justify-between h-full"
                        dataCursor="card"
                        dataCursorText="TECH"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div className="p-2.5 rounded-xl bg-purple-500/10 group-hover:bg-purple-500/20 text-purple-600 dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors border border-purple-500/20">
                              <IconComponent className="w-5 h-5" />
                            </div>

                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                                skill.status === 'Mastering'
                                  ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-500/40'
                                  : skill.status === 'Completed Coursework'
                                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                                  : 'bg-cyan-100 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/40'
                              }`}
                            >
                              {skill.status}
                            </span>
                          </div>

                          <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                            {skill.name}
                          </h4>

                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-sans">
                            {skill.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                          <span>Applied in projects</span>
                          <span>→</span>
                        </div>
                      </TiltCard>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
