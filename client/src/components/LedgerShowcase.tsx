import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Layers,
  FileSpreadsheet,
  ShieldCheck,
  ExternalLink,
  DollarSign,
  Users
} from 'lucide-react';
import { ledgerStartup } from '../data/portfolioData';

export const LedgerShowcase: React.FC = () => {

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden">
      {/* Background ambient accents for fintech look */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Section Header — Top pill badge removed as requested */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            Ledger — <span className="text-gradient-purple-cyan">Financial Intelligence for SMEs</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
          >
            {ledgerStartup.tagline} — Co-founded by Kubra Muhammad and proudly incubated at National Incubation Center (NIC) Hyderabad.
          </motion.p>
        </div>

        {/* Hero Card Container with Fintech Glass aesthetic */}
        <div className="rounded-3xl bg-white/90 dark:bg-gradient-to-b dark:from-[#121326]/90 dark:to-[#0c0d18]/90 border border-slate-200 dark:border-indigo-500/30 p-6 sm:p-10 shadow-xl dark:shadow-2xl relative transition-colors">
          
          {/* Top metadata row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10 gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-glow-purple">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {ledgerStartup.name}
                </h3>
                <span className="text-xs font-mono text-purple-600 dark:text-purple-400 font-semibold">
                  {ledgerStartup.badge}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://myledger.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs font-mono text-white flex items-center gap-2 shadow-glow-purple transition-all font-semibold"
              >
                <span>Launch myledger.pk</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Problem vs Solution Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-8">
            <div className="p-5 rounded-2xl bg-rose-50/50 dark:bg-[#17182a]/70 border border-rose-200 dark:border-white/5 space-y-2">
              <div className="text-xs font-mono text-rose-600 dark:text-red-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                The Business Problem
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                {ledgerStartup.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/50 dark:bg-[#17182a]/70 border border-emerald-200 dark:border-indigo-500/20 space-y-2">
              <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                The Ledger Solution
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                {ledgerStartup.solution}
              </p>
            </div>
          </div>

          {/* Real Website Screenshot Preview */}
          <div className="my-8 rounded-2xl bg-slate-50 dark:bg-[#090910] border border-slate-200 dark:border-white/10 overflow-hidden shadow-lg dark:shadow-2xl">
            {/* Browser Toolbar */}
            <div className="px-4 py-3 bg-slate-200/80 dark:bg-[#11121d] border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <a
                  href="https://myledger.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 text-[11px] font-mono text-purple-600 dark:text-purple-300 hover:underline"
                >
                  https://myledger.pk
                </a>
              </div>

              <a
                href="https://myledger.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-purple-600 dark:text-cyan-300 hover:underline font-semibold"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Actual Screenshot of myledger.pk */}
            <a
              href="https://myledger.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="block group relative overflow-hidden bg-slate-900"
            >
              <img
                src="/projects/myledger.png"
                alt="Ledger live website screenshot (myledger.pk)"
                className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                loading="lazy"
              />
            </a>
          </div>

          {/* Key Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {ledgerStartup.keyFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-purple-500/30 transition-colors"
              >
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 w-fit mb-3">
                  {idx === 0 && <TrendingUp className="w-4 h-4" />}
                  {idx === 1 && <Layers className="w-4 h-4" />}
                  {idx === 2 && <FileSpreadsheet className="w-4 h-4" />}
                  {idx === 3 && <ShieldCheck className="w-4 h-4" />}
                </div>
                <h4 className="text-xs font-bold font-display text-slate-900 dark:text-white">
                  {feat.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Founder Role & Mission */}
          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-indigo-500 dark:text-indigo-400 shrink-0" />
              <div className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-white">Kubra's Co-Founder Role:</span>{' '}
                {ledgerStartup.myRole}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://myledger.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-xs font-mono font-semibold border border-purple-300 dark:border-purple-500/30 hover:scale-105 transition-all"
              >
                <span>Visit myledger.pk</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
