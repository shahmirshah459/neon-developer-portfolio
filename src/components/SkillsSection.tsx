import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Brain, Code2, Database, Globe, Palette, Zap } from 'lucide-react';
import {
  SKILLS,
  filterSkills,
  type SkillCategory,
  type SkillItem,
} from '../utils/portfolioLogic';

const CATEGORIES: SkillCategory[] = ['All', 'Engineering', 'AI & Data', 'Design'];

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const iconClass = 'h-5 w-5 text-[#b993ff]';
  switch (iconKey) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'brain':
      return <Brain className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('python');

  const visibleSkills = filterSkills(SKILLS, activeCategory);
  const selectedSkill =
    visibleSkills.find((s) => s.id === selectedSkillId) ?? visibleSkills[0] ?? null;

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0.15, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#b993ff] tabular-nums">
            02. My Expertise
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-white">
            Tools I <span className="text-gradient-neon">work with.</span>
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter skills by discipline"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#11101d] p-1 self-start md:self-auto"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  const nextList = filterSkills(SKILLS, category);
                  if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSkillId)) {
                    setSelectedSkillId(nextList[0].id);
                  }
                }}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff] ${
                  isActive
                    ? 'bg-[#a56aff] text-white'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        layout
        data-testid="skills-grid"
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.id === skill.id;
            return (
              <motion.button
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSkillId(skill.id)}
                className={`group flex flex-col items-start rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff] ${
                  isSelected
                    ? 'border-[#a56aff]/80 bg-[#171528] shadow-[0_10px_32px_rgba(139,76,255,0.16)]'
                    : 'border-white/[0.09] bg-[#12111e] hover:border-[#a56aff]/50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    {renderSkillIcon(skill.iconKey)}
                  </span>
                  <span className="text-xs font-medium text-slate-400">{skill.category}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white">{skill.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{skill.subtitle}</p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {selectedSkill && (
        <div
          data-testid="selected-skill-detail"
          className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-7 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-white">
              {selectedSkill.name}{' '}
              <span className="font-normal text-slate-400">· {selectedSkill.subtitle}</span>
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{selectedSkill.summary}</p>
          </div>
          <p className="text-xs font-medium text-[#38cfff] md:text-right">
            {selectedSkill.stack.join(' · ')}
          </p>
        </div>
      )}
    </motion.section>
  );
}
