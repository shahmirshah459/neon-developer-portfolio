import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Pause, RotateCw, Sparkles } from 'lucide-react';
import {
  computeCardTilt,
  getNextCubeMode,
  type CubeMode,
  type DeveloperProfile,
} from '../utils/portfolioLogic';
import { buildCvDownloadUrl } from './CvModal';

interface HeroSectionProps {
  profile: DeveloperProfile;
}

const CUBE_MODE_LABEL: Record<CubeMode, string> = {
  orbit: 'Orbiting',
  prism: 'Prism Spin',
  paused: 'Paused',
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function HeroSection({ profile }: HeroSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cubeMode, setCubeMode] = useState<CubeMode>('orbit');

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!card || !stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const rect = stage.getBoundingClientRect();
    const { rotateX, rotateY } = computeCardTilt(event.clientX, event.clientY, rect, 10);
    card.style.setProperty('--tilt-x', `${rotateX}deg`);
    card.style.setProperty('--tilt-y', `${rotateY}deg`);
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--tilt-x', '0deg');
    card.style.setProperty('--tilt-y', '0deg');
  };

  const handleCycleCubeMode = () => {
    setCubeMode((prev) => getNextCubeMode(prev));
  };

  const cubeClass =
    cubeMode === 'orbit'
      ? 'cube-orbit'
      : cubeMode === 'prism'
        ? 'cube-prism'
        : 'cube-paused';

  const cvDownloadUrl = buildCvDownloadUrl(profile);

  return (
    <section
      id="home"
      className="relative mx-auto max-w-[1200px] px-6 pt-16 pb-24 lg:px-10 lg:pt-24 lg:pb-28"
    >
      <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        {/* Left Column: Staggered Editorial Entrance */}
        <div className="flex flex-col justify-between py-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="text-sm font-medium tracking-wide text-[#b993ff]"
            >
              {profile.name} <span aria-hidden="true">·</span> {profile.role}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-2xl font-display text-[clamp(2.5rem,4.6vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white text-balance"
            >
              Building Digital <span className="text-gradient-neon">Experiences</span> That Matter.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              I create modern websites, intelligent applications, and thoughtful digital
              experiences that turn ambitious ideas into fast, reliable products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(117,69,255,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(117,69,255,0.5)] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={cvDownloadUrl}
                download
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-white/[0.02] px-5 py-3 text-sm font-medium text-slate-200 hover:border-[#a56aff]/70 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a56aff]"
              >
                <Download className="h-4 w-4 text-[#b993ff]" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="mt-12 border-t border-white/[0.08] pt-6"
          >
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.12em] text-slate-400">
              <span className="whitespace-nowrap">Python Developer</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="whitespace-nowrap">Web Designer</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="whitespace-nowrap">AI Enthusiast</span>
            </p>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Cube Showcase */}
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          data-testid="hero-3d-stage"
          className="hero-3d-stage relative flex min-h-[380px] items-center justify-center p-4 lg:min-h-[450px]"
        >
          {/* Ambient orbital rings */}
          <div
            aria-hidden="true"
            className="orbit-ring-primary pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-[#a56aff]/25 sm:h-[340px] sm:w-[340px]"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#a56aff] shadow-[0_0_12px_#a56aff]" />
          </div>
          <div
            aria-hidden="true"
            className="orbit-ring-secondary pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#38cfff]/20 sm:h-[400px] sm:w-[400px]"
          >
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#38cfff] shadow-[0_0_12px_#38cfff]" />
          </div>

          {/* 3D Floating Card */}
          <div
            ref={cardRef}
            data-testid="floating-3d-card"
            data-cube-mode={cubeMode}
            className="tilt-card-3d relative z-10 flex w-full max-w-[310px] flex-col items-center justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-[#231d38]/90 via-[#151426]/95 to-[#10101c]/95 p-6 text-center shadow-[0_20px_70px_rgba(139,76,255,0.22)] backdrop-blur-xl"
          >
            <div className="flex w-full items-center justify-between text-xs text-slate-300">
              <span className="font-medium tracking-wider text-slate-300">Creative Mind</span>
              <button
                type="button"
                onClick={handleCycleCubeMode}
                aria-label={`Cycle 3D cube animation mode, currently ${CUBE_MODE_LABEL[cubeMode]}`}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#c5a5ff] hover:border-[#a56aff]/70 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                {cubeMode === 'paused' ? (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                ) : cubeMode === 'prism' ? (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{CUBE_MODE_LABEL[cubeMode]}</span>
              </button>
            </div>

            {/* 3D Cube with crisp architectural glyphs on faces */}
            <div className="my-12 flex items-center justify-center" aria-hidden="true">
              <div className={`cube-scene ${cubeClass}`}>
                <div className="cube-face cube-face-front font-display text-4xl font-bold text-white">
                  N
                </div>
                <div className="cube-face cube-face-back font-mono text-sm font-medium text-[#c5a5ff]/80">
                  AI
                </div>
                <div className="cube-face cube-face-right font-mono text-sm font-medium text-[#38cfff]/80">
                  3D
                </div>
                <div className="cube-face cube-face-left font-mono text-sm font-medium text-[#c5a5ff]/80">
                  PY
                </div>
                <div className="cube-face cube-face-top font-mono text-sm font-medium text-[#38cfff]/80">
                  UI
                </div>
                <div className="cube-face cube-face-bottom font-mono text-sm font-medium text-[#c5a5ff]/80">
                  JS
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Think. Design. Build.
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Turning imagination into digital reality.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
