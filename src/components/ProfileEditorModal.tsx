import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { DEFAULT_PROFILE, type DeveloperProfile } from '../utils/portfolioLogic';

interface ProfileEditorModalProps {
  isOpen: boolean;
  profile: DeveloperProfile;
  onSave: (next: DeveloperProfile) => void;
  onReset: () => void;
  onClose: () => void;
}

export default function ProfileEditorModal({
  isOpen,
  profile,
  onSave,
  onReset,
  onClose,
}: ProfileEditorModalProps) {
  const [draft, setDraft] = useState<DeveloperProfile>(profile);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDraft(profile);
      setError('');
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, portraitUrl: reader.result as string }));
        setError('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (draft.name.trim().length < 2 || draft.role.trim().length < 2) {
      setError('Name and role must each be at least 2 characters.');
      return;
    }
    onSave({
      ...draft,
      name: draft.name.trim(),
      role: draft.role.trim(),
      location: draft.location.trim() || DEFAULT_PROFILE.location,
      bioPrimary: draft.bioPrimary.trim() || DEFAULT_PROFILE.bioPrimary,
      bioSecondary: draft.bioSecondary.trim() || DEFAULT_PROFILE.bioSecondary,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-editor-title"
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
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11101d] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.78)] sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#b993ff]">
                  Profile &amp; Portrait
                </p>
                <h2 id="profile-editor-title" className="mt-1 font-display text-2xl font-bold text-white">
                  Customize Your Profile
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close profile editor"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-300 hover:border-[#a56aff]/70 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <img
                  src={draft.portraitUrl}
                  alt={`${draft.name} portrait preview`}
                  referrerPolicy="no-referrer"
                  className="h-20 w-16 rounded-xl border border-white/15 object-cover"
                />
                <div className="space-y-2">
                  <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white hover:border-[#a56aff] transition-colors">
                    <Upload className="h-4 w-4 text-[#b993ff]" aria-hidden="true" />
                    <span>Upload New Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                  </label>
                  <p className="text-xs text-slate-400">Stored locally in your browser.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="profile-name" className="block text-xs font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-3.5 py-2.5 text-sm text-white focus:border-[#a56aff] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="profile-role" className="block text-xs font-medium text-slate-300">
                    Role / Title
                  </label>
                  <input
                    id="profile-role"
                    type="text"
                    value={draft.role}
                    onChange={(e) => setDraft((prev) => ({ ...prev, role: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-3.5 py-2.5 text-sm text-white focus:border-[#a56aff] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-location" className="block text-xs font-medium text-slate-300">
                  Location &amp; Availability
                </label>
                <input
                  id="profile-location"
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft((prev) => ({ ...prev, location: e.target.value }))}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-3.5 py-2.5 text-sm text-white focus:border-[#a56aff] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="profile-bio" className="block text-xs font-medium text-slate-300">
                  Profile Bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  value={draft.bioPrimary}
                  onChange={(e) => setDraft((prev) => ({ ...prev, bioPrimary: e.target.value }))}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-3.5 py-2.5 text-sm text-white focus:border-[#a56aff] focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    onClose();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Default</span>
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[40px] rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-5 py-2 text-xs font-semibold text-white hover:opacity-95"
                  >
                    Save Profile
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
