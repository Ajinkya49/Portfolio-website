import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CAPABILITIES,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [hasPdfAsset, setHasPdfAsset] = useState(false);
  const [viewMode, setViewMode] = useState<'cv' | 'pdf'>('cv');
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown, true);

    let cancelled = false;
    fetch(PROFILE.resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const isPdf =
          res.ok && (res.headers.get('content-type') || '').includes('pdf');
        setHasPdfAsset(isPdf);
      })
      .catch(() => {
        if (!cancelled) setHasPdfAsset(false);
      });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown, true);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  const activeMode = hasPdfAsset && viewMode === 'pdf' ? 'pdf' : 'cv';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview for Ajinkya Babasaheb Kamble"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/75 p-4 sm:p-8 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col border hairline-border bg-[#F1EFEB] shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline-border px-5 py-3.5">
              <div className="min-w-0">
                <h2 className="truncate text-[15px] font-medium text-[#141311]">
                  {PROFILE.fullName} — Curriculum Vitae
                </h2>
                <p className="font-mono text-[11px] text-[#5C5952]">
                  B.E. CSE · Data Engineering · Full Stack · Applied AI
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {hasPdfAsset && (
                  <div
                    role="group"
                    aria-label="Resume format"
                    className="flex items-center gap-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('cv')}
                      aria-pressed={activeMode === 'cv'}
                      className={`px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        activeMode === 'cv'
                          ? 'bg-[#141311] text-[#F1EFEB]'
                          : 'border hairline-border text-[#5C5952] hover:text-[#141311]'
                      }`}
                    >
                      Formatted CV
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('pdf')}
                      aria-pressed={activeMode === 'pdf'}
                      className={`px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                        activeMode === 'pdf'
                          ? 'bg-[#141311] text-[#F1EFEB]'
                          : 'border hairline-border text-[#5C5952] hover:text-[#141311]'
                      }`}
                    >
                      Original PDF
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 bg-[#141311] px-3.5 py-2 font-mono text-[11px] text-[#F1EFEB] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>

                {hasPdfAsset && (
                  <a
                    href={PROFILE.resumeUrl}
                    download="Ajinkya_Babasaheb_Kamble_Resume.pdf"
                    className="inline-flex items-center gap-1.5 border hairline-border bg-[#F1EFEB] px-3 py-2 font-mono text-[11px] text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                )}

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center border hairline-border text-[#141311] transition-colors hover:bg-[#141311]/5 focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body: Formatted Architectural CV or Verified Original PDF */}
            <div className="relative flex-1 overflow-y-auto bg-[#E5E2DA] p-4 sm:p-8">
              {activeMode === 'pdf' ? (
                <iframe
                  title="Ajinkya Babasaheb Kamble Resume PDF"
                  src={PROFILE.resumeUrl}
                  className="h-full min-h-[600px] w-full border hairline-border bg-white"
                />
              ) : (
                <article
                  data-printable-cv="true"
                  className="mx-auto max-w-3xl border hairline-border bg-[#F1EFEB] p-6 sm:p-10 text-[#141311]"
                >
                  <header className="border-b hairline-border pb-5">
                    <h3 className="text-[26px] font-medium tracking-tight">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5C5952]">
                      {PROFILE.role} · {PROFILE.subline}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-[#5C5952]">
                      <span>{PROFILE.email}</span>
                      <span>{PROFILE.phone}</span>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#141311] underline underline-offset-4 hover:text-[#EA4C1E]"
                      >
                        LinkedIn <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#141311] underline underline-offset-4 hover:text-[#EA4C1E]"
                      >
                        GitHub ({PROFILE.githubHandle}) <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href={PROFILE.leetcodeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-[#141311] underline underline-offset-4 hover:text-[#EA4C1E]"
                      >
                        LeetCode (100+ solved) <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </header>

                  <section className="mt-6">
                    <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#EA4C1E]">
                      EDUCATION
                    </h4>
                    <div className="mt-2.5 space-y-2 text-[13px]">
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong>B.E. Computer Science &amp; Engineering — University of Mumbai</strong>
                        <span className="font-mono text-[11px] text-[#5C5952]">
                          Aug 2025 – Present · CGPA: 8.0
                        </span>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong>Diploma in Electronics &amp; Telecommunication — MSBTE</strong>
                        <span className="font-mono text-[11px] text-[#5C5952]">
                          Jul 2023 – May 2025 · 87.47%
                        </span>
                      </div>
                    </div>
                  </section>

                  <section className="mt-6 border-t hairline-border pt-5">
                    <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#EA4C1E]">
                      EXPERIENCE &amp; LEADERSHIP
                    </h4>
                    <div className="mt-3 space-y-4">
                      {EXPERIENCES.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex flex-wrap justify-between gap-2 text-[13px]">
                            <strong>
                              {exp.role} · {exp.organization}
                            </strong>
                            <span className="font-mono text-[11px] text-[#5C5952]">
                              {exp.period}
                            </span>
                          </div>
                          <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-[#5C5952]">
                            {exp.highlights.map((h) => (
                              <li key={h}>– {h}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-6 border-t hairline-border pt-5">
                    <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#EA4C1E]">
                      SELECTED PROJECTS
                    </h4>
                    <div className="mt-3 space-y-3">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap justify-between gap-2 text-[13px]">
                            <strong>{proj.title}</strong>
                            <span className="font-mono text-[11px] text-[#5C5952]">
                              {proj.stack.slice(0, 4).join(' · ')}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#5C5952]">
                            {proj.tagline} ({proj.outcomeSummary})
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-6 grid grid-cols-1 gap-6 border-t hairline-border pt-5 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#EA4C1E]">
                        CERTIFICATIONS &amp; ACHIEVEMENTS
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-[12px] text-[#5C5952]">
                        {CERTIFICATIONS.map((c) => (
                          <li key={c.id}>
                            <strong className="text-[#141311]">{c.title}</strong> ({c.issuer})
                          </li>
                        ))}
                        {ACHIEVEMENTS.map((a) => (
                          <li key={a.id}>
                            <strong className="text-[#141311]">{a.title}</strong> — {a.scale}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-mono text-[11px] tracking-[0.12em] text-[#EA4C1E]">
                        CORE TECHNICAL STACK
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-[12px] text-[#5C5952]">
                        {CAPABILITIES.slice(0, 5).map((cap) => (
                          <li key={cap.title}>
                            <strong className="text-[#141311]">{cap.title}:</strong> {cap.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </article>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
