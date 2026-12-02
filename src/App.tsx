import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProfileEditorModal from './components/ProfileEditorModal';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ScrollProgressBar from './components/ScrollProgressBar';
import SkillsSection from './components/SkillsSection';
import {
  DEFAULT_PROFILE,
  type DeveloperProfile,
  type ProjectItem,
} from './utils/portfolioLogic';

const PROFILE_STORAGE_KEY = 'neon_portfolio_profile_v1';

function loadInitialProfile(): DeveloperProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<DeveloperProfile>;
    if (parsed && typeof parsed.name === 'string' && typeof parsed.role === 'string') {
      return { ...DEFAULT_PROFILE, ...parsed };
    }
  } catch {
    // Ignore storage errors
  }
  return DEFAULT_PROFILE;
}

export default function App() {
  const [profile, setProfile] = useState<DeveloperProfile>(loadInitialProfile);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isProfileEditorOpen, setIsProfileEditorOpen] = useState(false);
  const [prefilledInquiry, setPrefilledInquiry] = useState('');

  const handleSaveProfile = (next: DeveloperProfile) => {
    setProfile(next);
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleInquireProject = (projectTitle: string) => {
    setSelectedProject(null);
    setPrefilledInquiry(`Hi! I'd like to discuss a project similar to ${projectTitle}.`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#080811] text-white">
        <ScrollProgressBar />

        <div
          aria-hidden="true"
          className="pointer-events-none fixed -left-36 top-24 -z-10 h-96 w-96 rounded-full bg-[#762bff]/20 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -right-36 top-[480px] -z-10 h-96 w-96 rounded-full bg-[#00bfff]/15 blur-[140px]"
        />

        <Navbar />

        <main>
          <HeroSection profile={profile} />
          <AboutSection
            profile={profile}
            onOpenCvPreview={() => setIsCvModalOpen(true)}
            onOpenProfileEditor={() => setIsProfileEditorOpen(true)}
          />
          <SkillsSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ContactSection prefilledSubject={prefilledInquiry} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onInquireProject={handleInquireProject}
        />

        <CvModal
          isOpen={isCvModalOpen}
          profile={profile}
          onClose={() => setIsCvModalOpen(false)}
        />

        <ProfileEditorModal
          isOpen={isProfileEditorOpen}
          profile={profile}
          onSave={handleSaveProfile}
          onReset={handleResetProfile}
          onClose={() => setIsProfileEditorOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
