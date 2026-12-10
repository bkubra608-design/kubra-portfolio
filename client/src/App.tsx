import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { CustomCursor } from './components/CustomCursor';
import { NeuralBackground } from './components/NeuralBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { LedgerShowcase } from './components/LedgerShowcase';
import { JourneyTimeline } from './components/JourneyTimeline';
import { Capabilities } from './components/Capabilities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const PortfolioContent: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-300 ${
      isDark
        ? 'bg-[#07070a] text-slate-100 selection:bg-purple-500/30 selection:text-purple-200'
        : 'bg-[#f8fafc] text-slate-900 selection:bg-purple-500/20 selection:text-purple-800'
    }`}>
      {/* Custom Fluid Cursor */}
      <CustomCursor />

      {/* Interactive Neural Canvas Background */}
      <NeuralBackground />

      {/* Floating Glassmorphic Navbar */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="relative z-10 flex flex-col space-y-8 sm:space-y-12">
        <Hero />
        <div id="about" className="scroll-mt-24">
          <About />
          <JourneyTimeline />
          <LedgerShowcase />
          <Capabilities />
        </div>
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Modern Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
};

export default App;
