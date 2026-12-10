import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Clean nav links: Capabilities, Ledger, and Journey are organized under About!
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // ScrollSpy
      const sections = navLinks.map(l => l.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-8 flex justify-center"
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`w-full max-w-5xl mx-auto flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${
            scrolled
              ? isDark
                ? 'bg-[#0f101d]/90 backdrop-blur-md border border-purple-500/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] shadow-purple-500/10'
                : 'bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)]'
              : isDark
              ? 'bg-[#121324]/50 backdrop-blur-sm border border-white/5'
              : 'bg-white/60 backdrop-blur-sm border border-slate-200/50'
          }`}
        >
          {/* Clean Name Brand — NO KM monogram box as requested */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex flex-col group cursor-pointer text-left"
          >
            <span className={`font-display font-bold text-base tracking-wide transition-colors ${
              isDark ? 'text-white group-hover:text-purple-300' : 'text-slate-900 group-hover:text-purple-600'
            }`}>
              Kubra Muhammad
            </span>
            <span className="text-[10px] text-purple-500 font-mono tracking-tighter">
              AI &amp; Automation • Quetta
            </span>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? 'text-white font-semibold'
                        : 'text-purple-700 font-semibold'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute inset-0 rounded-full -z-10 ${
                        isDark
                          ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/40'
                          : 'bg-purple-100 border border-purple-300'
                      }`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions: Theme Toggle & Let's Talk CTA (NO CLI, NO ICON) */}
          <div className="flex items-center gap-3">
            {/* Dark / Light Mode Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark/light theme"
              data-cursor="button"
              className={`p-2 rounded-full transition-all duration-300 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-purple-700 border border-slate-300/80 shadow-sm'
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
              ) : (
                <Moon className="w-4 h-4 text-purple-700" />
              )}
            </button>

            {/* Let's Talk button — Clean text only, NO icon as requested */}
            <button
              onClick={() => scrollTo('#contact')}
              className="relative group overflow-hidden rounded-full p-[1px] font-medium text-xs shadow-glow-purple"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 transition-all duration-300 group-hover:scale-105" />
              <span className={`relative flex items-center px-5 py-2 rounded-full transition-colors duration-200 font-semibold tracking-wide ${
                isDark
                  ? 'bg-[#0d0e17] group-hover:bg-[#0d0e17]/80 text-white'
                  : 'bg-white group-hover:bg-slate-50 text-slate-900'
              }`}>
                Let's Talk
              </span>
            </button>

            {/* Mobile hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-xl transition-colors ${
                isDark
                  ? 'text-slate-300 hover:text-white hover:bg-white/10'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-x-4 top-20 z-40 md:hidden rounded-2xl p-6 shadow-2xl backdrop-blur-xl border ${
              isDark
                ? 'bg-[#0f101d]/95 border-purple-500/20 text-white'
                : 'bg-white/95 border-slate-200 text-slate-900'
            }`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-2">
                <span className="text-xs font-mono font-semibold uppercase text-slate-400">Navigation</span>
                <button
                  onClick={toggleTheme}
                  className="flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                </button>
              </div>

              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeSection === link.href.substring(1)
                      ? isDark
                        ? 'bg-purple-500/20 text-purple-200 border border-purple-500/30'
                        : 'bg-purple-100 text-purple-800 border border-purple-300'
                      : isDark
                      ? 'text-slate-300 hover:bg-white/5'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
