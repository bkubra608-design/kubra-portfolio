import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';
import { TiltCard } from './TiltCard';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['All', 'AI & Agents', 'Web Apps', 'Startup'];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            Featured <span className="text-gradient-purple-cyan">Live Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            Authentic, deployed web applications and hackathon projects. Every project includes real live links and actual screenshots.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                activeCategory === cat
                  ? 'bg-purple-600 text-white shadow-glow-purple font-semibold'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white hover:border-purple-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TiltCard
                  maxTilt={8}
                  className="glass-panel hover:glass-panel-glow rounded-3xl overflow-hidden group cursor-pointer flex flex-col h-full border border-slate-200 dark:border-white/10"
                  onClick={() => setSelectedProject(project)}
                  dataCursor="card"
                  dataCursorText="EXPLORE"
                >
                  {/* Image container with real screenshot */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/5">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent dark:from-[#0e0f19] dark:via-[#0e0f19]/30 to-transparent pointer-events-none" />

                    {/* Category pill */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-black/70 backdrop-blur-md text-purple-700 dark:text-purple-300 text-[11px] font-mono border border-purple-200 dark:border-purple-500/30 shadow-sm font-semibold">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick view button */}
                    <div className="absolute bottom-4 right-4 p-2.5 rounded-full bg-purple-600 text-white shadow-glow-purple opacity-90 group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold font-display text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed font-sans">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div>
                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200 dark:border-white/5">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-white/5 text-[10px] font-mono text-purple-700 dark:text-cyan-300 border border-purple-200 dark:border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* External links */}
                      <div className="flex items-center justify-between pt-4 mt-2">
                        <span className="text-xs font-mono text-purple-600 dark:text-purple-400 group-hover:underline font-semibold">
                          View Details &amp; Highlights →
                        </span>

                        <div
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors"
                              title="GitHub Profile"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-white/5 dark:hover:bg-white/10 text-purple-700 hover:text-purple-900 dark:text-slate-300 dark:hover:text-cyan-300 transition-colors"
                              title="Live Website"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
