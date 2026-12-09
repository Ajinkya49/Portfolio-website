import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { PROFILE, type ProjectCategory } from '../data/portfolio';
import { HeroArchitectureCanvas } from './HeroArchitectureCanvas';

interface HeroHallProps {
  onOpenResume: () => void;
  onSelectDiscipline?: (category: Exclude<ProjectCategory, 'all'>) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroHall({ onOpenResume, onSelectDiscipline }: HeroHallProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hall"
      aria-label="Entrance hall"
      className="border-b hairline-border bg-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left architectural column (34% / 4 cols on 12-col grid) */}
        <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline-border px-5 pt-10 pb-10 sm:px-8 lg:col-span-4 lg:px-10 lg:pt-16 lg:pb-12">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="text-[clamp(3.75rem,7.2vw,6.75rem)] font-medium leading-[0.9] tracking-[-0.035em] text-[#141311]"
            >
              <span className="block">{PROFILE.firstName}</span>
              <span className="block">{PROFILE.lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-6 text-[19px] font-normal leading-snug text-[#141311]"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-2 font-mono text-[12px] leading-relaxed text-[#5C5952]"
            >
              {PROFILE.subline}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="mt-10 lg:mt-16"
          >
            <p className="max-w-[38ch] text-[16px] leading-[1.6] text-[#141311]/90">
              {PROFILE.heroBio}
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-3 bg-[#141311] px-5 py-3 text-[14px] font-medium text-[#F1EFEB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C1E]"
                >
                  <span>Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 border border-[#141311]/25 bg-transparent px-4 py-2.5 text-[14px] font-medium text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA4C1E]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[#141311]/35 py-1.5 text-[13px] font-medium text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C1E]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[#141311]/35 py-1.5 text-[13px] font-medium text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C1E]"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-[#141311]/35 py-1.5 text-[13px] font-medium text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C1E]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right showcase column (66% / 8 cols on 12-col grid) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-8"
        >
          <HeroArchitectureCanvas onSelectDiscipline={onSelectDiscipline} />
        </motion.div>
      </div>
    </section>
  );
}
