import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function RecognitionSection() {
  return (
    <section
      id="achievements"
      aria-label="Achievements and Certifications"
      className="border-b hairline-border bg-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Rail */}
        <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
          <div className="lg:sticky lg:top-[88px]">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              RECOGNITION
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
              Selections &amp; Credentials
            </p>
          </div>
        </div>

        {/* Right Content */}
        <div className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16">
          {/* Achievements Grid */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
              >
                <DraftingRule delay={idx * 0.04} className="mb-5" />
                <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] text-[#5C5952]">
                  <span>{item.tag}</span>
                  <span className="text-[#EA4C1E] tabular-nums">{item.scale}</span>
                </div>
                <h3 className="mt-2.5 text-[20px] font-medium tracking-tight text-[#141311]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#5C5952]">
                  {item.description}
                </p>
                {item.proofUrl && item.proofLabel && (
                  <div className="mt-3">
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-b border-[#141311]/35 pb-0.5 font-mono text-[11px] text-[#141311] transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E]"
                    >
                      <span>{item.proofLabel}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>

          {/* Certifications Ledger */}
          <div className="mt-16">
            <DraftingRule className="mb-8" />
            <h3 className="font-mono text-[12px] tracking-[0.12em] text-[#5C5952]">
              CERTIFICATIONS &amp; COURSEWORK
            </h3>

            <ul className="mt-6 divide-y divide-[#141311]/13 border-t hairline-border">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.id}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-[12px] text-[#5C5952] sm:col-span-3">
                    {cert.issuer}
                  </span>
                  <div className="sm:col-span-6">
                    <p className="text-[15px] font-medium text-[#141311]">
                      {cert.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#5C5952]">
                      {cert.detail}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 font-mono text-[11px] text-[#5C5952] sm:col-span-3 sm:text-right">
                    <span>{cert.period}</span>
                    {cert.proofUrl && cert.proofLabel && (
                      <a
                        href={cert.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-b border-[#EA4C1E]/45 pb-0.5 text-[#EA4C1E] transition-colors hover:border-[#EA4C1E]"
                      >
                        <span>{cert.proofLabel}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
