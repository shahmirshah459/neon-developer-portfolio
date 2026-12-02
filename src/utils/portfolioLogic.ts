export type SkillCategory = 'All' | 'Engineering' | 'AI & Data' | 'Design';
export type ProjectFilterCategory = 'All' | 'Web & 3D' | 'AI & Software';

export interface DeveloperProfile {
  name: string;
  role: string;
  location: string;
  bioPrimary: string;
  bioSecondary: string;
  portraitUrl: string;
}

export interface SkillItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<SkillCategory, 'All'>;
  iconKey: 'code' | 'globe' | 'zap' | 'brain' | 'palette' | 'database';
  summary: string;
  stack: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  filterGroup: Exclude<ProjectFilterCategory, 'All'>;
  year: string;
  title: string;
  summary: string;
  description: string;
  architectureNote: string;
  impactMetric: string;
  impactDetail: string;
  imageUrl: string;
  imageAlt: string;
  fallbackGradient: string;
  stack: string[];
  highlights: string[];
  role: string;
}

export type CubeMode = 'orbit' | 'prism' | 'paused';

export interface ContactFormValues {
  name: string;
  email: string;
  projectType?: string;
  budget?: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const PORTFOLIO_EMAIL = 'hello@neonportfolio.dev';

export const DEFAULT_PROFILE: DeveloperProfile = {
  name: 'Claire Lin',
  role: 'Creative Software Developer',
  location: 'San Francisco · Available Remotely',
  bioPrimary:
    "I'm a computer science developer focused on building expressive web products, Python services, and practical AI workflows. Every build starts with clean architecture and ends with responsive, tactile craft.",
  bioSecondary:
    'From 3D interactive product showcases to full-stack Flask and TypeScript applications, I turn complex technical ideas into interfaces people genuinely enjoy using.',
  portraitUrl: '/src/assets/images/developer_portrait_1796204378848.jpg',
};

export const PROJECT_TYPES = [
  'Web App & Interactive UI',
  'AI Workflow / Prototype',
  'Full-Stack Python + React',
  'Design System & 3D Showcase',
] as const;

export const BUDGET_RANGES = [
  'Under $2k · Sprint',
  '$2k – $5k · Standard Build',
  '$5k+ · Full Product',
  'Advisory / Collaboration',
] as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Backend & Automation',
    category: 'Engineering',
    iconKey: 'code',
    summary: 'Building clean REST APIs, Flask services, data pipelines, and automation scripts.',
    stack: ['Flask', 'FastAPI', 'Pytest', 'AsyncIO'],
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    subtitle: 'Web Architecture',
    category: 'Design',
    iconKey: 'globe',
    summary: 'Crafting responsive grid layouts, semantic markup, and hardware-accelerated 3D CSS.',
    stack: ['Semantic HTML', 'Tailwind CSS', 'CSS 3D', 'Accessibility'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Interactive Frontend',
    category: 'Engineering',
    iconKey: 'zap',
    summary: 'Engineering modular TypeScript and React interfaces with smooth state transitions.',
    stack: ['TypeScript', 'React', 'DOM APIs', 'Vite'],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    subtitle: 'Applied AI & ML',
    category: 'AI & Data',
    iconKey: 'brain',
    summary: 'Designing structured prompt pipelines, semantic retrieval, and intelligent user workflows.',
    stack: ['LLM Workflows', 'Embeddings', 'Evaluation', 'Agents'],
  },
  {
    id: 'ui-ux',
    name: 'UI / UX Design',
    subtitle: 'Product & Spatial Systems',
    category: 'Design',
    iconKey: 'palette',
    summary: 'Shaping cohesive design systems with disciplined contrast, typography, and motion.',
    stack: ['Figma', 'Design Systems', 'Prototyping', 'Motion'],
  },
  {
    id: 'databases',
    name: 'Databases',
    subtitle: 'Data Modeling',
    category: 'AI & Data',
    iconKey: 'database',
    summary: 'Structuring relational schemas, indexing strategies, and reliable persistence layers.',
    stack: ['PostgreSQL', 'SQLite', 'Query Tuning', 'Migrations'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dreamscape',
    index: '01',
    category: 'Web Development',
    filterGroup: 'Web & 3D',
    year: '2026',
    title: 'Dreamscape Website',
    summary: 'A creative and aesthetic interactive 3D web experience.',
    description:
      'Dreamscape pairs tactile spatial depth with responsive editorial layout. Built around smooth scroll choreography, layered glassmorphic surfaces, and lightweight compositor animations that maintain 60fps across desktop and mobile.',
    architectureNote:
      'Decoupled pointer physics compute bounded CSS custom properties without triggering React re-renders on every frame, keeping animation frames strictly on the GPU compositor.',
    impactMetric: '60 fps',
    impactDetail: 'Zero layout shift across desktop and mobile with sub-second first interactive paint.',
    imageUrl: '/src/assets/images/project_dreamscape_1796203808329.jpg',
    imageAlt: '3D glassmorphic neon violet and cyan ribbon sculpture for Dreamscape Website',
    fallbackGradient: 'from-[#5b2a87] to-[#cf6fa9]',
    stack: ['React', 'TypeScript', 'CSS 3D', 'Motion'],
    highlights: [
      'Hardware-accelerated 3D perspective stage with bounded cursor tracking',
      'WCAG AA contrast calibration across deep obsidian surfaces',
      'Zero layout shift responsive grid across desktop and mobile viewports',
    ],
    role: 'Design & Frontend Engineering',
  },
  {
    id: 'leadflow-ai',
    index: '02',
    category: 'Artificial Intelligence',
    filterGroup: 'AI & Software',
    year: '2026',
    title: 'LeadFlow AI',
    summary: 'An intelligent lead qualification and routing engine.',
    description:
      'LeadFlow AI structures incoming prospect inquiries through deterministic scoring rubrics and natural-language summarization, surfacing clear next actions for lean product teams without noisy dashboards.',
    architectureNote:
      'A Python Flask intake pipeline validates payloads, extracts structured intent schemas, and persists scored briefs into indexed PostgreSQL tables for instant team triage.',
    impactMetric: '3.4x Faster',
    impactDetail: 'Reduced manual prospect triage time from 18 minutes to under 5 minutes per inquiry.',
    imageUrl: '/src/assets/images/project_leadflow_1796203807985.jpg',
    imageAlt: '3D isometric glowing cobalt and violet optical fiber prism core for LeadFlow AI',
    fallbackGradient: 'from-[#075b83] to-[#6545b5]',
    stack: ['Python', 'Flask', 'Structured AI', 'PostgreSQL'],
    highlights: [
      'Deterministic qualification pipeline with structured JSON output',
      'Automated priority routing based on project scope and timeline',
      'Sub-second search and filtering across incoming client briefs',
    ],
    role: 'Full-Stack & AI Architecture',
  },
  {
    id: 'business-launch-os',
    index: '03',
    category: 'Business Software',
    filterGroup: 'AI & Software',
    year: '2026',
    title: 'Business Launch OS',
    summary: 'A modular platform for planning and growing early-stage ventures.',
    description:
      'Business Launch OS organizes founder roadmaps, milestone checklists, and financial runway scenarios into a unified workspace designed for clarity from initial concept through product launch.',
    architectureNote:
      'Pure domain calculation modules drive runway forecasts and dependency graphs independently from UI components, enabling deterministic unit-test coverage across every scenario.',
    impactMetric: '100% Typed',
    impactDetail: 'End-to-end typed schema contracts between Python forecasting endpoints and React views.',
    imageUrl: '/src/assets/images/project_launch_os_1796203809084.jpg',
    imageAlt: '3D modular obsidian and amethyst glass blocks for Business Launch OS',
    fallbackGradient: 'from-[#34345c] to-[#9a54c7]',
    stack: ['TypeScript', 'Python', 'SQL', 'Design System'],
    highlights: [
      'Modular milestone planner with dependency tracking',
      'Tabular financial projections and launch readiness checks',
      'Keyboard-first navigation and instant local state persistence',
    ],
    role: 'Product Design & Engineering',
  },
  {
    id: 'aether-canvas',
    index: '04',
    category: 'Spatial Systems',
    filterGroup: 'Web & 3D',
    year: '2026',
    title: 'Aether Spatial Canvas',
    summary: 'Interactive multi-layer vector grid and glass UI toolkit.',
    description:
      'Aether Spatial Canvas explores layered depth for modern developer tools, combining crisp vector coordinate grids, accessible keyboard shortcuts, and subtle optical refraction without visual clutter.',
    architectureNote:
      'Built on composable surface tokens and strict contrast scales so layered dark panels remain readable at every elevation tier.',
    impactMetric: '4.8:1+ AA',
    impactDetail: 'Verified readable contrast across every interactive surface and focus state.',
    imageUrl: '/src/assets/images/project_aether_canvas_1796204378670.jpg',
    imageAlt: '3D smoked obsidian glass layers and glowing electric cyan wireframe vectors for Aether Spatial Canvas',
    fallbackGradient: 'from-[#0d3b54] to-[#2e1e5b]',
    stack: ['TypeScript', 'Tailwind CSS', 'Motion', 'SVG'],
    highlights: [
      'Accessible keyboard navigation and focus management across layered panels',
      'Composable motion primitives respecting reduced-motion preferences',
      'Modular token scale tuned for dark spatial interfaces',
    ],
    role: 'Design Engineering & Motion',
  },
];

export function filterSkills(skills: SkillItem[], category: SkillCategory): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectFilterCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.filterGroup === category);
}

export function computeCardTilt(
  cursorX: number,
  cursorY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxDegrees = 10
): { rotateX: number; rotateY: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0 };
  }
  const normalizedX = (cursorX - rect.left) / rect.width - 0.5;
  const normalizedY = (cursorY - rect.top) / rect.height - 0.5;

  const clampedX = Math.max(-0.5, Math.min(0.5, normalizedX));
  const clampedY = Math.max(-0.5, Math.min(0.5, normalizedY));

  const rotateY = Number((clampedX * 2 * maxDegrees).toFixed(2));
  const rotateX = Number((-clampedY * 2 * maxDegrees).toFixed(2));

  return { rotateX, rotateY };
}

export function getNextCubeMode(current: CubeMode): CubeMode {
  if (current === 'orbit') return 'prism';
  if (current === 'prism') return 'paused';
  return 'orbit';
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief description (at least 10 characters).';
  }

  return errors;
}
