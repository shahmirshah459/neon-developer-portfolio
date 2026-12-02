import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Loader2, Mail } from 'lucide-react';
import {
  BUDGET_RANGES,
  PORTFOLIO_EMAIL,
  PROJECT_TYPES,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface SubmittedReceipt {
  id: string;
  name: string;
  projectType: string;
}

export default function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string>(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[1]);
  const [message, setMessage] = useState(prefilledSubject);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage(prefilledSubject);
      setReceipt(null);
      setErrors({});
      setSubmitError('');
    }
  }, [prefilledSubject]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateContactForm({
      name,
      email,
      projectType,
      budget,
      message,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, projectType, budget, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        name?: string;
        projectType?: string;
        errors?: ContactFormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError('Unable to send your message right now. Please try again.');
        }
        return;
      }

      setReceipt({
        id: data.id ?? 'INQ-SAVED',
        name: data.name ?? name.trim(),
        projectType: data.projectType ?? projectType,
      });
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitError('Network error while sending inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(true);
    }
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0.15, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto max-w-[1200px] border-t border-white/[0.08] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[#b993ff] tabular-nums">
            04. Get in Touch
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-white text-balance">
            Have an idea? <span className="text-gradient-neon">Let&apos;s build it.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
            I&apos;m always interested in creative web builds, AI prototypes, and engineering
            collaborations. Send a brief below or reach out directly by email.
          </p>

          <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-white hover:border-[#a56aff]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                <Mail className="h-4 w-4 text-[#b993ff]" aria-hidden="true" />
                <span>{PORTFOLIO_EMAIL}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-300 hover:border-[#38cfff]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-slate-400">Typical response time: within 24 hours.</p>
          </div>
        </div>

        {/* Full-Stack Contact Form */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#12111e] p-6 sm:p-8">
          {receipt ? (
            <div data-testid="contact-confirmation" className="py-8 text-center sm:py-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-300">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                Thanks, {receipt.name}.
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                Your inquiry for <span className="text-white">{receipt.projectType}</span> has been
                received and saved. Reference:{' '}
                <span className="font-mono text-[#38cfff] tabular-nums">{receipt.id}</span>
              </p>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="mt-7 inline-flex min-h-[44px] items-center rounded-lg border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:border-[#a56aff] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#a56aff] focus:outline-none focus:ring-1 focus:ring-[#a56aff]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="alex@studio.io"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#a56aff] focus:outline-none focus:ring-1 focus:ring-[#a56aff]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    value={projectType}
                    onChange={(event) => setProjectType(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-4 py-3 text-sm text-white focus:border-[#a56aff] focus:outline-none focus:ring-1 focus:ring-[#a56aff]"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Scope / Budget
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-4 py-3 text-sm text-white focus:border-[#a56aff] focus:outline-none focus:ring-1 focus:ring-[#a56aff]"
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Project Idea
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about what you are building, goals, and timeline..."
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#0a0a14] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#a56aff] focus:outline-none focus:ring-1 focus:ring-[#a56aff]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p role="alert" className="text-xs text-rose-400">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8b4cff] to-[#3a9cff] px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_24px_rgba(117,69,255,0.35)] hover:opacity-95 disabled:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38cfff]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </motion.section>
  );
}
