import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Rocket, Target, BookOpen, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export const About: React.FC = () => {
  const coreValues = [
    {
      title: "Pragmatic Engineering",
      desc: "Focusing on real business utility over hype — turning intelligent algorithms into reliable, working software.",
      icon: Target
    },
    {
      title: "Agentic Autonomy",
      desc: "Believing future systems should act with intentionality, executing multi-step goals with human oversight.",
      icon: BrainCircuit
    },
    {
      title: "Startup Mindset",
      desc: "Applying founder curiosity through Ledger to solve cash flow and accounting hurdles for micro-businesses.",
      icon: Rocket
    }
  ];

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
            Behind the <span className="text-gradient-purple-cyan">Code &amp; Vision</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            An authentic reflection of my technical journey, core motivations, and ongoing learning path from Quetta, Balochistan.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Narrative & Values */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                Building with curiosity, grounded in real problem-solving.
              </h3>
              
              <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.aboutDetailed.paragraph1}
              </p>

              <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {personalInfo.aboutDetailed.paragraph2}
              </p>

              {/* Verified Credentials */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Agentic AI &amp; Python Certified</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                  <span>Modern Web Development (In Progress)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Co-Founder @ Ledger</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>Automation Architect (n8n / Make)</span>
                </div>
              </div>
            </div>

            {/* Currently Learning Live HUD */}
            <div className="glass-panel-glow rounded-2xl p-5 border border-purple-300 dark:border-purple-500/30 flex items-start gap-4">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-300 shrink-0 mt-0.5">
                <BookOpen className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 font-semibold">
                  Current Focus &amp; Deep-Dive
                </div>
                <div className="text-sm font-medium text-slate-900 dark:text-white mt-1">
                  {personalInfo.aboutDetailed.currentlyLearning}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Digital ID Card & Principles */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-4"
          >
            <TiltCard
              maxTilt={12}
              className="glass-panel-glow rounded-3xl p-6 sm:p-7 relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[11px] font-mono text-purple-600 dark:text-purple-300">
                  IDENTITY_DESCRIPTOR // v2.6
                </span>
              </div>

              <div className="mt-5 space-y-3 font-mono text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Developer</span>
                  <span className="text-slate-900 dark:text-white font-semibold">{personalInfo.name}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Specialization</span>
                  <span className="text-cyan-600 dark:text-cyan-300 font-semibold">Agentic AI &amp; Web Dev</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Ventures</span>
                  <a
                    href="https://myledger.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 dark:text-purple-300 font-semibold hover:underline"
                  >
                    Ledger
                  </a>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-white/5">
                  <span className="text-slate-500 dark:text-slate-400">Origin</span>
                  <span className="text-slate-700 dark:text-slate-200 font-medium">Quetta, Balochistan</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500 dark:text-slate-400">Status</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    Open to Collaborations
                  </span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-purple-500/5 dark:bg-white/5 border border-purple-200 dark:border-white/5 text-center">
                <span className="text-xs text-slate-700 dark:text-slate-300 italic font-sans">
                  "Turning complex agentic workflows into frictionless, human-friendly tools."
                </span>
              </div>
            </TiltCard>

            {/* Core Values Cards */}
            <div className="space-y-3">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div
                    key={idx}
                    className="glass-panel p-4 rounded-2xl flex items-start gap-3.5 hover:border-purple-500/30 transition-colors"
                  >
                    <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold font-display text-slate-900 dark:text-white uppercase tracking-wider">
                        {val.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
