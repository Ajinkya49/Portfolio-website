import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolio';
import { DraftingRule } from './DraftingRule';

type ProjectionMode = 'etl' | 'ml';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function EngineeringRoom() {
  const [mode, setMode] = useState<ProjectionMode>('etl');

  return (
    <section
      id="engineering"
      aria-label="Engineering projection room"
      className="border-b hairline-border-dark bg-[#0E0E0D] text-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Rail */}
        <div className="border-b lg:border-b-0 lg:border-r hairline-border-dark px-5 py-12 sm:px-8 lg:col-span-4 lg:px-10 lg:py-16">
          <div className="lg:sticky lg:top-[88px]">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#F1EFEB]">
              ENGINEERING
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#9E9A90]">
              Projection room
            </p>
          </div>
        </div>

        {/* Right Chamber */}
        <div className="px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="max-w-[28ch] text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.14] tracking-[-0.02em] text-[#F1EFEB] text-balance"
          >
            Pipelines, models, and full-stack systems—each tied to measurable engineering proof.
          </motion.p>

          {/* Interactive Projection Diagram (Echoing Fig. 3 in Reference) */}
          <figure className="mt-10 border hairline-border-dark bg-[#141311] p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] tracking-wider text-[#9E9A90]">
                {mode === 'etl'
                  ? 'Fig. 6A — Star Schema query scan reduction vs unindexed raw logs'
                  : 'Fig. 6B — Iterative validation curve across ML & Vision benchmarks'}
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Projection mode">
                <button
                  type="button"
                  onClick={() => setMode('etl')}
                  aria-pressed={mode === 'etl'}
                  className={`px-3 py-1.5 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                    mode === 'etl'
                      ? 'bg-[#EA4C1E] text-[#F1EFEB]'
                      : 'border hairline-border-dark text-[#9E9A90] hover:text-[#F1EFEB]'
                  }`}
                >
                  Star Schema ETL
                </button>
                <button
                  type="button"
                  onClick={() => setMode('ml')}
                  aria-pressed={mode === 'ml'}
                  className={`px-3 py-1.5 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                    mode === 'ml'
                      ? 'bg-[#EA4C1E] text-[#F1EFEB]'
                      : 'border hairline-border-dark text-[#9E9A90] hover:text-[#F1EFEB]'
                  }`}
                >
                  Applied AI &amp; ML
                </button>
              </div>
            </div>

            {mode === 'etl' ? (
              <svg
                viewBox="0 0 720 230"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Comparison curve showing raw unpartitioned scan latency rising steeply versus bounded Star Schema warehouse latency"
              >
                {/* Axes */}
                <line x1="48" y1="26" x2="48" y2="188" stroke="#F1EFEB" strokeOpacity="0.35" />
                <line x1="48" y1="188" x2="686" y2="188" stroke="#F1EFEB" strokeOpacity="0.35" />
                <text x="28" y="34" fill="#9E9A90" fontSize="11" fontFamily="Fragment Mono, monospace">
                  cost
                </text>
                <text x="652" y="206" fill="#9E9A90" fontSize="11" fontFamily="Fragment Mono, monospace">
                  rows
                </text>

                {/* Target SLA threshold */}
                <line
                  x1="48"
                  y1="126"
                  x2="686"
                  y2="126"
                  stroke="#F1EFEB"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                />
                <text x="692" y="130" fill="#9E9A90" fontSize="11" fontFamily="Fragment Mono, monospace">
                  SLA
                </text>

                {/* Unindexed full scan curve */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  d="M 48 180 Q 260 165, 420 112 T 655 32"
                  fill="none"
                  stroke="#9E9A90"
                  strokeWidth="1.5"
                />
                <text x="485" y="54" fill="#9E9A90" fontSize="10" fontFamily="Fragment Mono, monospace">
                  raw unpartitioned CSV scan
                </text>

                {/* Star schema curve */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
                  d="M 48 182 Q 250 164, 430 148 T 665 134"
                  fill="none"
                  stroke="#EA4C1E"
                  strokeWidth="2"
                />
                <text x="438" y="164" fill="#EA4C1E" fontSize="10" fontFamily="Fragment Mono, monospace">
                  PySpark + Star Schema (fact_trips + dims)
                </text>

                {/* Crossing highlight */}
                <line x1="382" y1="126" x2="382" y2="188" stroke="#EA4C1E" strokeWidth="1.2" />
                <circle cx="382" cy="126" r="4" fill="#EA4C1E" />
                <text x="374" y="206" fill="#EA4C1E" fontSize="11" fontFamily="Fragment Mono, monospace">
                  n*
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 720 230"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Validation benchmarks showing 94%+ accuracy on Mental Fitness Prediction and 78% field accuracy on AgriAI"
              >
                <line x1="48" y1="26" x2="48" y2="188" stroke="#F1EFEB" strokeOpacity="0.35" />
                <line x1="48" y1="188" x2="686" y2="188" stroke="#F1EFEB" strokeOpacity="0.35" />
                <text x="20" y="34" fill="#9E9A90" fontSize="11" fontFamily="Fragment Mono, monospace">
                  acc%
                </text>
                <text x="642" y="206" fill="#9E9A90" fontSize="11" fontFamily="Fragment Mono, monospace">
                  iter
                </text>

                {/* 94% line */}
                <line x1="48" y1="54" x2="686" y2="54" stroke="#EA4C1E" strokeOpacity="0.45" strokeDasharray="4 4" />
                <text x="58" y="46" fill="#EA4C1E" fontSize="10" fontFamily="Fragment Mono, monospace">
                  Mental Fitness Prediction (Scikit-learn): 94%+ classification accuracy
                </text>

                {/* 78% line */}
                <line x1="48" y1="96" x2="686" y2="96" stroke="#F1EFEB" strokeOpacity="0.3" strokeDasharray="4 4" />
                <text x="58" y="88" fill="#F1EFEB" fillOpacity="0.85" fontSize="10" fontFamily="Fragment Mono, monospace">
                  AgriAI Pilot (Gemini Vision): 78%
                </text>

                {/* Iterative validation progression */}
                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  d="M 48 168 L 190 132 L 340 96 L 510 66 L 650 54"
                  fill="none"
                  stroke="#EA4C1E"
                  strokeWidth="2"
                />
                {[
                  { x: 48, y: 168, label: 'baseline' },
                  { x: 190, y: 132, label: 'cleaning' },
                  { x: 340, y: 96, label: '78% field' },
                  { x: 510, y: 66, label: 'features' },
                  { x: 650, y: 54, label: '94%+' }
                ].map((pt) => (
                  <g key={pt.label}>
                    <circle cx={pt.x} cy={pt.y} r="4" fill="#EA4C1E" />
                    <text
                      x={pt.x - 14}
                      y={pt.y + 18}
                      fill="#9E9A90"
                      fontSize="10"
                      fontFamily="Fragment Mono, monospace"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            )}

            <figcaption className="mt-4 border-t border-dashed hairline-border-dark pt-3 font-mono text-[11px] text-[#9E9A90]">
              {mode === 'etl'
                ? 'PySpark null-handling and normalized fact_trips / dim_* tables eliminate repeated raw full-table scans.'
                : 'Combining Scikit-learn preprocessing pipelines (94%+) with real-world Gemini Vision evaluation (78% across 2 Indian farms).'}
            </figcaption>
          </figure>

          {/* 2-Column Capabilities Matrix */}
          <ul className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {CAPABILITIES.map((cap, idx) => (
              <motion.li
                key={cap.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
              >
                <DraftingRule dark delay={idx * 0.03} className="mb-5" />
                <h3 className="text-[18px] font-medium text-[#F1EFEB]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#F1EFEB]/75">
                  {cap.description}
                </p>
                <p className="mt-3 font-mono text-[11px] text-[#EA4C1E]">
                  {cap.href ? (
                    <a
                      href={cap.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-b border-[#EA4C1E]/40 pb-0.5 hover:border-[#EA4C1E] transition-colors"
                    >
                      <span>{cap.proof}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    cap.proof
                  )}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
