import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#07070d]/90 backdrop-blur-xl py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-8 md:flex-row">
        
        {/* Brand & Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2">
          <span className="font-display font-bold text-base text-slate-900 dark:text-white">
            {personalInfo.name}
          </span>

          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans">
            Designed with curiosity. Built with code. Quetta, Balochistan.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://myledger.pk/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 dark:text-purple-400 font-semibold hover:underline"
          >
            myledger.pk ↗
          </a>
        </div>

        {/* Social Icons & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={socialLinks.find(s => s.platform === 'GitHub')?.url || 'https://github.com/bkubra608-design'}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-200/80 hover:bg-slate-300 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-purple-600 dark:text-slate-400 dark:hover:text-white transition-colors"
            title="GitHub: @bkubra608-design"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={socialLinks.find(s => s.platform === 'LinkedIn')?.url || 'https://www.linkedin.com/in/kubra-muhammad-a139313a4/'}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-slate-200/80 hover:bg-slate-300 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-white transition-colors"
            title="LinkedIn: in/kubra-muhammad-a139313a4"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-full bg-slate-200/80 hover:bg-slate-300 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 hover:text-purple-600 dark:text-slate-400 dark:hover:text-white transition-colors"
            title="Email: bkubra608@gmail.com"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-purple-100 dark:bg-purple-600/30 hover:bg-purple-600 text-purple-700 dark:text-purple-200 hover:text-white transition-all ml-2 border border-purple-300 dark:border-purple-500/40"
            title="Back to Top"
            data-cursor="button"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-500 gap-2">
        <div>
          © {currentYear} {personalInfo.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-1">
          <span>Co-Founder @ Ledger</span>
          <span>•</span>
          <a href="https://myledger.pk/" target="_blank" rel="noopener noreferrer" className="hover:underline text-purple-600 dark:text-purple-400">myledger.pk</a>
        </div>
      </div>
    </footer>
  );
};
