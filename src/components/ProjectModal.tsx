import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireProject: (projectTitle: string) => void;
}

type CaseStudyTab = 'overview' | 'architecture' | 'outcomes';

export default function ProjectModal({
  project,
  onClose,
  onInquireProject,
}: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('overview');

  useEffect(() => {
    setImageError(false);
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11101d] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#b993ff] tabular-nums">
                  {project.index} <span aria-hidden="true">·</span> {project.category}{' '}
                  <span aria-hidden="true">·</span> {project.year}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#a56aff]/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`mt-5 h-52 w-full overflow-hidden rounded-xl bg-gradient-to-br sm:h-64 ${project.fallbackGradient}`}
            >
              {!imageError ? (
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-6xl font-bold text-white/90 tabular-nums">
                  {project.index}
                </div>
              )}
            </div>

            {/* Metadata + Case Study Tabs */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div
                role="tablist"
                aria-label="Case study sections"
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#0b0a14] p-1"
              >
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'architecture', label: 'Architecture' },
                    { id: 'outcomes', label: 'Outcomes' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff] ${
                        isActive
                          ? 'bg-[#a56aff] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-[#38cfff]">{project.stack.join(' · ')}</span>
            </div>

            {/* Tab Content */}
            <div className="mt-5 min-h-[120px]">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <p className="text-xs font-medium text-slate-400">Role: {project.role}</p>
                  <p className="text-base leading-relaxed text-slate-200">{project.description}</p>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-slate-200">
                    {project.architectureNote}
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#38cfff]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'outcomes' && (
                <div className="space-y-3">
                  <p className="font-display text-3xl font-bold text-white tabular-nums">
                    {project.impactMetric}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">{project.impactDetail}</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56aff]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onInquireProject(project.title)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                <span>Discuss a Similar Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
