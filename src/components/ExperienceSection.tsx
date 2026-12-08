import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience and Leadership"
      className="border-b hairline-border bg-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Rail */}
        <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
          <div className="lg:sticky lg:top-[88px]">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              EXPERIENCE
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
              Internships &amp; Leadership
            </p>
          </div>
        </div>

        {/* Right Experience List */}
        <div className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16">
          <div>
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                className="py-8 first:pt-0 last:pb-0"
              >
                {idx > 0 && <DraftingRule className="mb-8" />}

                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-[22px] font-medium tracking-tight text-[#141311]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-[15px] text-[#5C5952]">
                      {exp.organization} · {exp.location}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[12px] text-[#5C5952] shrink-0">
                    <span>{exp.period}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#EA4C1E]">{exp.badgeText}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-[15px] leading-[1.65] text-[#141311]/90">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="font-mono text-[#8C8880]">
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {(exp.linkUrl || exp.secondaryLinkUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-5">
                    {exp.linkUrl && exp.linkLabel && (
                      <a
                        href={exp.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#141311]/35 pb-0.5 text-[13px] font-medium text-[#141311] transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E]"
                      >
                        <span>{exp.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {exp.secondaryLinkUrl && exp.secondaryLinkLabel && (
                      <a
                        href={exp.secondaryLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#EA4C1E]/45 pb-0.5 text-[13px] font-medium text-[#EA4C1E] transition-colors hover:border-[#EA4C1E]"
                      >
                        <span>{exp.secondaryLinkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
