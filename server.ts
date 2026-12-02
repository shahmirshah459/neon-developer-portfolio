import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { buildResumePdf, DEFAULT_RESUME_PROFILE } from './src/utils/cvPdf.ts';
import { validateContactForm } from './src/utils/portfolioLogic.ts';

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  submittedAt: string;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const inMemoryInquiries: StoredInquiry[] = [];

function persistInquiry(entry: StoredInquiry) {
  inMemoryInquiries.push(entry);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing: StoredInquiry[] = fs.existsSync(INQUIRIES_FILE)
      ? (JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf8')) as StoredInquiry[])
      : [];
    existing.push(entry);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(existing.slice(-100), null, 2), 'utf8');
  } catch {
    // Fallback to in-memory storage if filesystem is read-only
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/cv', (req, res) => {
    const candidateName =
      typeof req.query.name === 'string' && req.query.name.trim().length > 1
        ? req.query.name.trim().slice(0, 60)
        : DEFAULT_RESUME_PROFILE.name;
    const candidateRole =
      typeof req.query.role === 'string' && req.query.role.trim().length > 2
        ? req.query.role.trim().slice(0, 80)
        : DEFAULT_RESUME_PROFILE.role;
    const candidateSummary =
      typeof req.query.summary === 'string' && req.query.summary.trim().length > 10
        ? req.query.summary.trim().slice(0, 420)
        : DEFAULT_RESUME_PROFILE.summary;
    const candidateLocation =
      typeof req.query.location === 'string' && req.query.location.trim().length > 2
        ? req.query.location.trim().slice(0, 80)
        : DEFAULT_RESUME_PROFILE.location;

    const pdfBuffer = buildResumePdf({
      ...DEFAULT_RESUME_PROFILE,
      name: candidateName,
      role: candidateRole,
      location: candidateLocation,
      summary: candidateSummary,
    });

    const safeFilePrefix = candidateName.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${safeFilePrefix || 'Developer'}_CV.pdf"`
    );
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.send(pdfBuffer);
  });

  app.post('/api/contact', (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const name = typeof body.name === 'string' ? body.name : '';
    const email = typeof body.email === 'string' ? body.email : '';
    const projectType =
      typeof body.projectType === 'string' && body.projectType.trim()
        ? body.projectType.trim().slice(0, 80)
        : 'Web App & Interactive UI';
    const budget =
      typeof body.budget === 'string' && body.budget.trim()
        ? body.budget.trim().slice(0, 80)
        : '$2k – $5k · Standard Build';
    const message = typeof body.message === 'string' ? body.message : '';

    const errors = validateContactForm({ name, email, projectType, budget, message });
    if (Object.keys(errors).length > 0) {
      res.status(400).json({ ok: false, errors });
      return;
    }

    const inquiry: StoredInquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name: name.trim(),
      email: email.trim(),
      projectType,
      budget,
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    persistInquiry(inquiry);

    res.status(201).json({
      ok: true,
      id: inquiry.id,
      submittedAt: inquiry.submittedAt,
      name: inquiry.name,
      projectType: inquiry.projectType,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
