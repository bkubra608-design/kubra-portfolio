import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ExternalLink, Bot, Workflow, Code, Github, Linkedin, Mail, FileText, Sparkles } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background glow pools */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 dark:bg-purple-600/20 rounded-full blur-[120px] -z-10" />
      <div className="pointer-events-none absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[100px] -z-10" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headlines & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
          
          {/* Headline — Starting directly with greeting as requested (top pill badge removed) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Hi👋🏻 , <br />
              <span className="text-gradient-purple-cyan inline-block mt-1">
                It's Kubra Muhammad
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4"
          >
            <h2 className="text-lg sm:text-2xl font-medium text-slate-700 dark:text-slate-300 font-display">
              {personalInfo.tagline}
            </h2>
          </motion.div>

          {/* Short Bio — Clean: Quetta, Balochistan, Co-Founder of Ledger (NO NIC Hyderabad in hero as requested) */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed font-sans"
          >
            From <span className="text-purple-600 dark:text-purple-300 font-semibold">Quetta, Balochistan</span>, I build practical intelligent solutions across{' '}
            <span className="text-purple-600 dark:text-purple-300 font-semibold">Agentic AI architectures</span>,{' '}
            <span className="text-cyan-600 dark:text-cyan-300 font-semibold">business workflow automation (n8n &amp; Make)</span>, and{' '}
            <span className="text-blue-600 dark:text-blue-300 font-semibold">modern web development</span>. Co-Founder of{' '}
            <a
              href="https://myledger.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 dark:text-purple-300 font-semibold underline decoration-purple-500/50 underline-offset-4 hover:text-purple-500"
            >
              Ledger
            </a>.
          </motion.p>

          {/* CTA Buttons — "Explore My Work" & "Visit Ledger" (NO NIC Hyderabad in button text) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={() => scrollTo('projects')}
              data-cursor="button"
              className="relative group px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.7)] transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
            >
              <span>Explore My Work</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <a
              href="https://myledger.pk/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-[#131422] dark:hover:bg-[#1a1b2e] border border-slate-300 dark:border-purple-500/30 text-slate-800 dark:text-slate-200 font-medium text-sm transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
            >
              <span>Visit Ledger</span>
              <ExternalLink className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            </a>
          </motion.div>

          {/* Social Icons & CV */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex items-center gap-4 text-slate-600 dark:text-slate-400"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">Channels:</span>
            
            <a
              href={socialLinks.find(s => s.platform === 'GitHub')?.url || 'https://github.com/bkubra608-design'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-200/80 hover:bg-purple-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-purple-600 dark:text-slate-300 dark:hover:text-purple-300 transition-colors border border-slate-300 dark:border-white/5"
              title="GitHub: @bkubra608-design"
              data-cursor="button"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={socialLinks.find(s => s.platform === 'LinkedIn')?.url || 'https://www.linkedin.com/in/kubra-muhammad-a139313a4/'}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-slate-200/80 hover:bg-cyan-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors border border-slate-300 dark:border-white/5"
              title="LinkedIn: in/kubra-muhammad-a139313a4"
              data-cursor="button"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 rounded-full bg-slate-200/80 hover:bg-purple-100 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-purple-600 dark:text-slate-300 dark:hover:text-purple-300 transition-colors border border-slate-300 dark:border-white/5"
              title="Email: bkubra608@gmail.com"
              data-cursor="button"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.cvUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200/80 hover:bg-slate-300 dark:bg-white/5 dark:hover:bg-white/10 text-xs text-slate-800 dark:text-slate-300 border border-slate-300 dark:border-white/10 transition-colors font-mono font-medium"
              title="Download Resume"
              data-cursor="button"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive AI Orb & Badges */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] flex items-center justify-center"
          >
            {/* Outer Rotating Glowing Ring */}
            <div className="absolute inset-0 rounded-full border border-purple-500/30 border-dashed animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-cyan-500/30 animate-pulse-slow" />

            {/* Central Holographic Sphere */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotateZ: [0, 5, 0, -5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-1 shadow-[0_0_60px_rgba(139,92,246,0.35)] flex items-center justify-center backdrop-blur-md"
            >
              {/* Inner Core */}
              <div className="w-full h-full rounded-full bg-white/95 dark:bg-[#0d0e17]/90 flex flex-col items-center justify-center p-6 text-center border border-slate-200 dark:border-white/10 shadow-inner relative overflow-hidden transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
                
                <Sparkles className="w-8 h-8 text-cyan-500 dark:text-cyan-400 animate-pulse mb-2" />
                <span className="font-display font-bold text-base text-slate-900 dark:text-white tracking-wider">
                  KUBRA MUHAMMAD
                </span>
                <span className="text-[11px] font-mono text-purple-600 dark:text-purple-300 mt-1">
                  Agentic AI &amp; Web Dev
                </span>
                <a
                  href="https://myledger.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-[10px] text-purple-700 dark:text-purple-300 font-medium bg-purple-50 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30 hover:underline"
                >
                  Co-Founder @ Ledger
                </a>
              </div>
            </motion.div>

            {/* Floating Badge 1: Agentic AI Specialist (removed & Python as circled) */}
            <motion.div
              animate={{ y: [-5, 8, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 sm:top-4 sm:left-0 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#131422]/90 border border-purple-300 dark:border-purple-500/40 shadow-xl backdrop-blur-md flex items-center gap-2.5 transition-colors"
            >
              <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-600 dark:text-purple-400">
                <Bot className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Specialist</div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">Agentic AI</div>
              </div>
            </motion.div>

            {/* Floating Badge 2: Workflow Automation */}
            <motion.div
              animate={{ y: [6, -8, 6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-2 -left-2 sm:bottom-6 sm:left-2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#131422]/90 border border-cyan-300 dark:border-cyan-500/40 shadow-xl backdrop-blur-md flex items-center gap-2.5 transition-colors"
            >
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                <Workflow className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Specialization</div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">n8n &amp; Make Automation</div>
              </div>
            </motion.div>

            {/* Floating Badge 3: Web Dev */}
            <motion.div
              animate={{ y: [-8, 6, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-[#131422]/90 border border-blue-300 dark:border-blue-500/40 shadow-xl backdrop-blur-md flex items-center gap-2.5 transition-colors"
            >
              <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-600 dark:text-blue-400">
                <Code className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Building</div>
                <div className="text-xs font-semibold text-slate-900 dark:text-white">Modern Web Dev</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
};
