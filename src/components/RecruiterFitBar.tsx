import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  PROFILE,
  PROJECTS,
  RECRUITER_TRACKS,
  type RecruiterRoleTrackId
} from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

interface RecruiterFitBarProps {
  onJumpToProject: (projectId: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function RecruiterFitBar({ onJumpToProject }: RecruiterFitBarProps) {
  const [selectedRole, setSelectedRole] = useState<RecruiterRoleTrackId>('data');
  const [copied, setCopied] = useState(false);

  const activeTrack =
    RECRUITER_TRACKS.find((t) => t.id === selectedRole) ?? RECRUITER_TRACKS[0];

  const featuredProjects = activeTrack.featuredProjectIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="recruiter-brief"
      aria-label="60-second recruiter role fit brief"
      className="border-b hairline-border bg-[#EAE7E1]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Architectural Rail (34%) */}
        <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline-border px-5 py-8 sm:px-8 lg:col-span-4 lg:px-10 lg:py-10">
          <div>
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              60-SECOND BRIEF
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
              Recruiter role-fit selector &amp; direct contact
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <DraftingRule />
            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-testid="copy-email-btn"
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                  copied
                    ? 'border-[#EA4C1E] bg-[#EA4C1E] text-[#F1EFEB]'
                    : 'hairline-border bg-[#F1EFEB] text-[#141311] hover:border-[#EA4C1E] hover:text-[#EA4C1E]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email · {PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-[#141311]/35 py-1.5 font-mono text-[11px] text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Role-Fit Panel (66%) */}
        <div className="px-5 py-8 sm:px-8 lg:col-span-8 lg:px-14 lg:py-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[#5C5952]">
              FILTER BY TARGET ROLE
            </span>
            <div
              role="group"
              aria-label="Target engineering role"
              className="flex flex-wrap gap-1.5"
            >
              {RECRUITER_TRACKS.map((track) => {
                const isActive = track.id === selectedRole;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setSelectedRole(track.id)}
                    aria-pressed={isActive}
                    data-testid={`role-track-${track.id}`}
                    className={`px-3.5 py-1.5 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                      isActive
                        ? 'bg-[#141311] text-[#F1EFEB]'
                        : 'border hairline-border bg-[#F1EFEB] text-[#5C5952] hover:text-[#141311]'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <DraftingRule className="mt-5" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="mt-5"
              data-testid="recruiter-track-panel"
            >
              <p className="text-[19px] sm:text-[21px] font-medium leading-snug tracking-tight text-[#141311] text-balance">
                {activeTrack.headline}
              </p>
              <p className="mt-2 font-mono text-[12px] text-[#EA4C1E]">
                {activeTrack.coreStack}
              </p>

              <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#141311]/90">
                {activeTrack.highlights.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono text-[#8C8880]">
                      –
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
                <span className="font-mono text-[11px] text-[#5C5952]">
                  Relevant work:
                </span>
                {featuredProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onJumpToProject(proj.id)}
                    className="inline-flex items-center gap-1.5 border hairline-border bg-[#F1EFEB] px-3 py-1.5 font-mono text-[11px] text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                  >
                    <span>
                      {proj.figureNumber} · {proj.title}
                    </span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
