import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  filterProjects,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_FILTERS: ProjectFilterCategory[] = ['All', 'Web & 3D', 'AI & Software'];

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0.15, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#b993ff] tabular-nums">
            03. Selected Work
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-white">
            Featured <span className="text-gradient-neon">projects.</span>
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#11101d] p-1 self-start md:self-auto"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff] ${
                  isActive
                    ? 'bg-[#a56aff] text-white'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        data-testid="projects-grid"
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const hasImageError = Boolean(failedImages[project.id]);
            return (
              <motion.button
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#12111e] p-4 text-left transition-colors duration-150 hover:border-[#a56aff]/75 hover:shadow-[0_14px_40px_rgba(139,76,255,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br ${project.fallbackGradient}`}
                >
                  {!hasImageError ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-5xl font-bold text-white/90 tabular-nums">
                      {project.index}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between px-1 pt-5 pb-1">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-[#b993ff] tabular-nums">
                        {project.index} <span aria-hidden="true">·</span> {project.category}{' '}
                        <span aria-hidden="true">·</span> {project.year}
                      </p>
                      <span className="font-mono text-xs font-medium text-[#38cfff] tabular-nums">
                        {project.impactMetric}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-semibold text-white group-hover:text-[#c9a9ff] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs font-medium text-slate-400">
                    <span>{project.stack.slice(0, 3).join(' · ')}</span>
                    <span className="inline-flex items-center gap-1 text-slate-200 group-hover:text-[#38cfff] transition-colors whitespace-nowrap shrink-0">
                      Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
