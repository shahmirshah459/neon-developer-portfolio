import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, Eye, Pencil } from 'lucide-react';
import type { DeveloperProfile } from '../utils/portfolioLogic';
import { buildCvDownloadUrl } from './CvModal';

interface AboutSectionProps {
  profile: DeveloperProfile;
  onOpenCvPreview: () => void;
  onOpenProfileEditor: () => void;
}

const FOCUS_METRICS = [
  { index: '01', value: '3+ Years', label: 'Hands-on building with Python & modern web stacks' },
  { index: '02', value: '12+ Builds', label: 'Interactive web interfaces, APIs, and AI concepts' },
  { index: '03', value: '60 fps', label: 'Compositor-first motion and responsive layout craft' },
];

export default function AboutSection({
  profile,
  onOpenCvPreview,
  onOpenProfileEditor,
}: AboutSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const cvDownloadUrl = buildCvDownloadUrl(profile);

  const initials = profile.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0.15, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
        {/* Studio Portrait Frame */}
        <div className="mx-auto w-full max-w-[340px] lg:mx-0">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#231d38] to-[#11101d] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            {!portraitError ? (
              <img
                src={profile.portraitUrl}
                alt={`Studio portrait of ${profile.name}, ${profile.role}`}
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-5xl font-bold text-white/80">
                {initials || 'CL'}
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080811]/90 via-[#080811]/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
              <p className="text-xs text-slate-300">{profile.location}</p>
            </div>
          </div>
        </div>

        {/* Editorial Bio & CV / Profile Actions */}
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#b993ff] tabular-nums">
            01. About Me
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-white text-balance">
            Creating with <span className="text-gradient-neon">purpose.</span>
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
            <p>{profile.bioPrimary}</p>
            <p>{profile.bioSecondary}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={cvDownloadUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(117,69,255,0.3)] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={onOpenCvPreview}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-[#a56aff]/70 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
            >
              <Eye className="h-4 w-4 text-[#38cfff]" aria-hidden="true" />
              <span>Preview CV</span>
            </button>

            <button
              type="button"
              onClick={onOpenProfileEditor}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-white/35 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56aff]"
            >
              <Pencil className="h-3.5 w-3.5 text-[#b993ff]" aria-hidden="true" />
              <span>Customize Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Proof & Focus Strip */}
      <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-10 sm:grid-cols-3">
        {FOCUS_METRICS.map((item) => (
          <div key={item.index} className="space-y-1.5">
            <p className="font-mono text-xs text-slate-500 tabular-nums">{item.index}</p>
            <p className="font-display text-2xl font-semibold text-white tabular-nums">
              {item.value}
            </p>
            <p className="text-sm leading-relaxed text-slate-400">{item.label}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
