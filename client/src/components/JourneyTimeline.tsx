import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Rocket, ArrowRight, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { journeyMilestones } from '../data/portfolioData';

export const JourneyTimeline: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'education' | 'startup' | 'project'>('all');

  const filteredMilestones =
    filter === 'all'
      ? journeyMilestones
      : journeyMilestones.filter((m) => m.type === filter);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header — Top pill badge removed as requested */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            Learning &amp; <span className="text-gradient-purple-cyan">Professional Journey</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            A transparent timeline of education in Quetta, teaching assistance, Saylani certifications, and startup product development with Ledger.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Milestones' },
            { id: 'startup', label: 'Startup Ventures' },
            { id: 'education', label: 'Education & Training' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                filter === item.id
                  ? 'bg-purple-600 text-white shadow-glow-purple font-semibold'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Timeline Line & Items */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-purple-300 dark:border-purple-500/30 space-y-12 ml-2 sm:ml-4">
          {filteredMilestones.map((item, idx) => {
            const isCompleted = item.status === 'completed';
            const isInProgress = item.status === 'in-progress';
            const isLedger = item.id.includes('ledger');

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group"
              >
                {/* Node marker on the line */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-transform group-hover:scale-125 ${
                    isCompleted
                      ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                      : isInProgress
                      ? 'bg-purple-100 dark:bg-purple-950 border-purple-500 text-purple-600 dark:text-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                      : 'bg-slate-200 dark:bg-slate-900 border-slate-400 dark:border-slate-600 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : isInProgress ? (
                    <Clock className="w-3.5 h-3.5 animate-spin-slow" />
                  ) : (
                    <ArrowRight className="w-3 h-3" />
                  )}
                </div>

                {/* Card Container */}
                <div className="glass-panel hover:glass-panel-glow p-6 rounded-2xl transition-all space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      {item.type === 'education' && <GraduationCap className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
                      {item.type === 'startup' && <Rocket className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />}
                      {item.type === 'project' && <Briefcase className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />}

                      <span className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {item.role}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-purple-700 dark:text-purple-300 px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/20 font-medium">
                        {item.period}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-semibold ${
                          isCompleted
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30'
                            : isInProgress
                            ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border border-purple-300 dark:border-purple-500/30'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                      {item.organization}
                    </div>

                    {isLedger && (
                      <a
                        href="https://myledger.pk/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-600 dark:text-purple-300 hover:underline font-semibold"
                      >
                        <span>myledger.pk</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  {/* Skills badges */}
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {item.skillsGained.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-[10px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
