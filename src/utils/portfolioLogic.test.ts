import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILLS,
  PROJECTS,
  filterSkills,
  filterProjects,
  computeCardTilt,
  getNextCubeMode,
  validateContactForm,
} from './portfolioLogic';
import { buildResumePdf, DEFAULT_RESUME_PROFILE } from './cvPdf';

test('filterSkills returns all skills for All and narrows by category', () => {
  assert.equal(filterSkills(SKILLS, 'All').length, 6);
  const engineering = filterSkills(SKILLS, 'Engineering');
  assert.equal(engineering.length, 2);
  assert.ok(engineering.every((s) => s.category === 'Engineering'));

  const aiData = filterSkills(SKILLS, 'AI & Data');
  assert.equal(aiData.length, 2);

  const design = filterSkills(SKILLS, 'Design');
  assert.equal(design.length, 2);
});

test('filterProjects filters across All, Web & 3D, and AI & Software', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 4);
  const web3d = filterProjects(PROJECTS, 'Web & 3D');
  assert.equal(web3d.length, 2);
  assert.ok(web3d.every((p) => p.filterGroup === 'Web & 3D'));

  const aiSoftware = filterProjects(PROJECTS, 'AI & Software');
  assert.equal(aiSoftware.length, 2);
  assert.ok(aiSoftware.every((p) => p.filterGroup === 'AI & Software'));
});

test('computeCardTilt centers at zero and clamps extreme coordinates', () => {
  const rect = { left: 100, top: 100, width: 300, height: 300 };

  const center = computeCardTilt(250, 250, rect, 10);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0 });

  const farTopRight = computeCardTilt(900, -200, rect, 10);
  assert.deepEqual(farTopRight, { rotateX: 10, rotateY: 10 });

  const farBottomLeft = computeCardTilt(-500, 900, rect, 10);
  assert.deepEqual(farBottomLeft, { rotateX: -10, rotateY: -10 });

  const zeroRect = computeCardTilt(50, 50, { left: 0, top: 0, width: 0, height: 0 });
  assert.deepEqual(zeroRect, { rotateX: 0, rotateY: 0 });
});

test('getNextCubeMode cycles through orbit, prism, and paused', () => {
  assert.equal(getNextCubeMode('orbit'), 'prism');
  assert.equal(getNextCubeMode('prism'), 'paused');
  assert.equal(getNextCubeMode('paused'), 'orbit');
});

test('validateContactForm rejects invalid fields and accepts valid submissions', () => {
  const emptyErrors = validateContactForm({ name: ' ', email: 'bad', message: 'short' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@studio.io',
    projectType: 'Web App & Interactive UI',
    budget: '$2k – $5k · Standard Build',
    message: 'Looking to collaborate on a 3D product showcase website.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildResumePdf generates a valid PDF 1.4 document containing profile info', () => {
  const pdfBuffer = buildResumePdf({
    ...DEFAULT_RESUME_PROFILE,
    name: 'Mir Shah',
  });
  const text = pdfBuffer.toString('utf8');
  assert.ok(text.startsWith('%PDF-1.4\n'));
  assert.ok(text.includes('%%EOF'));
  assert.ok(text.includes('Mir Shah'));
  assert.ok(text.includes('EXPERIENCE'));
  assert.ok(text.includes('SELECTED PROJECTS'));
});
