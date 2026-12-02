import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Mail, MapPin, X } from 'lucide-react';
import { DEFAULT_RESUME_PROFILE } from '../utils/cvPdf';
import { PORTFOLIO_EMAIL, type DeveloperProfile } from '../utils/portfolioLogic';

interface CvModalProps {
  isOpen: boolean;
  profile: DeveloperProfile;
  onClose: () => void;
}

export function buildCvDownloadUrl(profile: DeveloperProfile): string {
  const params = new URLSearchParams({
    name: profile.name,
    role: profile.role,
    location: profile.location,
    summary: profile.bioPrimary,
  });
  return `/api/cv?${params.toString()}`;
}

export default function CvModal({ isOpen, profile, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const downloadUrl = buildCvDownloadUrl(profile);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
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
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11101d] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.78)] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#b993ff]">
                  Curriculum Vitae
                </p>
                <h2
                  id="cv-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {profile.name}
                </h2>
                <p className="mt-1 text-sm text-slate-300">{profile.role}</p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#38cfff]" aria-hidden="true" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-[#b993ff]" aria-hidden="true" />
                    {PORTFOLIO_EMAIL}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={downloadUrl}
                  download
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#a56aff]/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Structured CV Body */}
            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h3 className="font-mono text-xs font-medium tracking-[0.1em] text-[#b993ff]">
                  Summary
                </h3>
                <p className="mt-2 leading-relaxed text-slate-300">{profile.bioPrimary}</p>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <h3 className="font-mono text-xs font-medium tracking-[0.1em] text-[#b993ff]">
                  Experience
                </h3>
                <div className="mt-3 space-y-4">
                  {DEFAULT_RESUME_PROFILE.experience.map((exp) => (
                    <div key={exp.role} className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-white">
                          {exp.role}{' '}
                          <span className="font-normal text-slate-400">· {exp.org}</span>
                        </p>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{exp.highlight}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs font-medium tracking-[0.1em] text-[#b993ff]">
                    Education
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-300">
                    {DEFAULT_RESUME_PROFILE.education}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-medium tracking-[0.1em] text-[#b993ff]">
                    Core Technical Stack
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-slate-300">
                    {DEFAULT_RESUME_PROFILE.skills.map((skill) => (
                      <li key={skill} className="leading-snug">
                        · {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
