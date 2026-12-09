import { motion } from 'motion/react';
import { CHRONOLOGY } from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ChronologySection() {
  return (
    <section
      id="chronology"
      aria-label="Chronology"
      className="border-b hairline-border bg-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky Rail */}
        <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
          <div className="lg:sticky lg:top-[88px]">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              CHRONOLOGY
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
              Mumbai, 2023 to Present
            </p>
          </div>
        </div>

        {/* Right Timeline */}
        <div className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16">
          <ul>
            {CHRONOLOGY.map((group, idx) => (
              <motion.li
                key={group.year}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                className="py-7 first:pt-0 last:pb-0"
              >
                {idx > 0 && <DraftingRule className="mb-7" />}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <span className="font-mono text-[14px] font-medium tabular-nums text-[#EA4C1E] sm:col-span-3">
                    {group.year}
                  </span>

                  <ul className="space-y-5 sm:col-span-9">
                    {group.entries.map((entry) => (
                      <li key={entry.title}>
                        <p className="text-[16px] font-medium leading-snug text-[#141311]">
                          {entry.title}
                        </p>
                        {entry.subtitle && (
                          <p className="mt-1 text-[14px] leading-relaxed text-[#5C5952]">
                            {entry.subtitle}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
