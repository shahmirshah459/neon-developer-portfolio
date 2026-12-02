export interface ResumeProfile {
  name: string;
  role: string;
  location: string;
  email: string;
  headline: string;
  summary: string;
  education: string;
  experience: Array<{
    period: string;
    role: string;
    org: string;
    highlight: string;
  }>;
  skills: string[];
  projects: Array<{
    title: string;
    year: string;
    summary: string;
  }>;
}

export const DEFAULT_RESUME_PROFILE: ResumeProfile = {
  name: 'Claire Lin',
  role: 'Creative Software Developer & AI Systems Builder',
  location: 'San Francisco · Remote Worldwide',
  email: 'hello@neonportfolio.dev',
  headline: 'Full-Stack Web Engineering · Python & Applied AI · Spatial UI',
  summary:
    'Computer science graduate and creative software developer crafting responsive web applications, Python/Flask backends, and applied AI interfaces with disciplined visual design.',
  education: 'B.S. in Computer Science — Human-Computer Interaction & Systems Track (2022–2026)',
  experience: [
    {
      period: '2025 – Present',
      role: 'Creative Full-Stack Developer',
      org: 'Neon Interactive Studio',
      highlight:
        'Designed and shipped 3D interactive web experiences, Python APIs, and AI lead-routing tools.',
    },
    {
      period: '2024 – 2025',
      role: 'Software Engineering Intern',
      org: 'VectorLabs Cloud',
      highlight:
        'Built TypeScript dashboard modules, PostgreSQL query pipelines, and automated API test suites.',
    },
  ],
  skills: [
    'Python (Flask, FastAPI, AsyncIO)',
    'TypeScript, React, Vite, Tailwind CSS',
    'HTML5, CSS 3D Transforms, Motion Choreography',
    'Applied AI Workflows, Structured Outputs, Evaluation',
    'PostgreSQL, SQLite, Schema Design, REST APIs',
  ],
  projects: [
    {
      title: 'Dreamscape Website',
      year: '2026',
      summary: 'Spatial 3D web showcase running at 60fps with bounded pointer physics.',
    },
    {
      title: 'LeadFlow AI',
      year: '2026',
      summary: 'Automated prospect scoring and structured intake routing powered by Python & AI.',
    },
    {
      title: 'Business Launch OS',
      year: '2026',
      summary: 'Modular planning workspace for early-stage milestones and runway modeling.',
    },
    {
      title: 'Aether Spatial Canvas',
      year: '2026',
      summary: 'Layered obsidian glass and vector-grid interface kit for interactive tooling.',
    },
  ],
};

function sanitizePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '·') return '-';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildResumePdf(profile: ResumeProfile = DEFAULT_RESUME_PROFILE): Buffer {
  const commands: string[] = [];
  let y = 748;

  const addLine = (text: string, font: 'F1' | 'F2', size: number, leading: number, indent = 54) => {
    if (y < 52) return;
    const safe = sanitizePdfText(text);
    commands.push(`BT /${font} ${size} Tf ${indent} ${y} Td (${safe}) Tj ET`);
    y -= leading;
  };

  const addSectionHeading = (title: string) => {
    y -= 6;
    addLine(title.toUpperCase(), 'F2', 10, 16);
  };

  addLine(profile.name, 'F2', 20, 24);
  addLine(profile.role, 'F1', 11, 16);
  addLine(`${profile.location}  |  ${profile.email}`, 'F1', 9.5, 18);

  addSectionHeading('Profile');
  for (const line of wrapText(profile.summary, 86)) {
    addLine(line, 'F1', 10, 14);
  }

  addSectionHeading('Experience');
  for (const exp of profile.experience) {
    addLine(`${exp.role} - ${exp.org} (${exp.period})`, 'F2', 10, 14);
    for (const line of wrapText(exp.highlight, 82)) {
      addLine(`- ${line}`, 'F1', 9.5, 13, 64);
    }
    y -= 4;
  }

  addSectionHeading('Education');
  addLine(profile.education, 'F1', 10, 16);

  addSectionHeading('Core Technical Stack');
  for (const skillLine of profile.skills) {
    addLine(`- ${skillLine}`, 'F1', 9.5, 13, 64);
  }

  addSectionHeading('Selected Projects');
  for (const proj of profile.projects) {
    addLine(`${proj.title} (${proj.year})`, 'F2', 10, 14);
    for (const line of wrapText(proj.summary, 82)) {
      addLine(line, 'F1', 9.5, 13, 64);
    }
    y -= 3;
  }

  const streamContent = commands.join('\n');
  const streamByteLength = Buffer.byteLength(streamContent, 'utf8');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = '%PDF-1.4\n';
  let body = '';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(header + body, 'utf8'));
    body += obj;
  }

  const xrefOffset = Buffer.byteLength(header + body, 'utf8');
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(header + body + xref + trailer, 'utf8');
}
