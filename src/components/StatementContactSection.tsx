import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

interface StatementContactProps {
  onOpenResume: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function StatementContactSection({ onOpenResume }: StatementContactProps) {
  return (
    <>
      {/* Editorial Statement Section */}
      <section
        id="about"
        aria-label="Statement"
        className="border-b hairline-border bg-[#F1EFEB]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
            <div className="lg:sticky lg:top-[88px]">
              <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
                STATEMENT
              </h2>
              <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
                Engineering notes
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16"
          >
            <div className="max-w-[60ch] space-y-6">
              <p className="text-[clamp(1.35rem,2.4vw,1.85rem)] font-normal leading-[1.3] tracking-[-0.015em] text-[#141311] text-balance">
                {PROFILE.statementLead}
              </p>
              {PROFILE.statementParagraphs.map((para) => (
                <p key={para} className="text-[16px] leading-[1.7] text-[#5C5952]">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Closing Chamber */}
      <section
        id="contact"
        aria-label="Contact"
        className="bg-[#EAE7E1] text-[#141311]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              CONTACT
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]">
              Mumbai · India
            </p>
          </div>

          <div className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <p className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#141311] text-balance">
                Have something worth building?
              </p>
              <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-[#5C5952]">
                Open to Data Engineering, Applied AI, and Full-Stack roles or collaborative builds.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 bg-[#141311] px-5 py-3 text-[14px] font-medium text-[#F1EFEB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EA4C1E] focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Ajinkya</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 border border-[#141311]/30 bg-[#F1EFEB] px-5 py-3 text-[14px] font-medium text-[#141311] whitespace-nowrap shrink-0 transition-colors hover:border-[#141311] focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </button>
              </div>

              <DraftingRule className="mt-10" />

              <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-6 text-[14px]">
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#141311] hover:text-[#EA4C1E] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#141311] hover:text-[#EA4C1E] transition-colors"
                  >
                    <span>GitHub ({PROFILE.githubHandle})</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#141311] hover:text-[#EA4C1E] transition-colors"
                  >
                    <span>LeetCode ({PROFILE.leetcodeHandle} · 100+ solved)</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-[13px] text-[#5C5952] hover:text-[#141311] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#5C5952] hover:text-[#141311] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </li>
              </ul>

              <footer className="mt-12 font-mono text-[11px] text-[#5C5952]">
                {PROFILE.fullName} · Mumbai · 2026
              </footer>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
