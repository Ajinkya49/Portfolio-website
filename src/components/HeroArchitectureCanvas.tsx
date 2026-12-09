import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ProjectCategory } from '../data/portfolio';

interface CalloutSpec {
  id: 'data' | 'ai' | 'fullstack';
  label: string;
  filterLabel: string;
  sub: string;
  anchorX: number;
  anchorY: number;
  labelX: number;
  labelY: number;
  summary: string;
}

const CALLOUTS: CalloutSpec[] = [
  {
    id: 'data',
    label: 'DATA ENGINEER',
    filterLabel: 'Data builds',
    sub: 'PySpark · Databricks · Star Schema',
    anchorX: 300,
    anchorY: 225,
    labelX: 82,
    labelY: 158,
    summary: 'Ingesting millions of NYC TLC trip records into Azure Data Lake Gen2 & normalized warehouses.'
  },
  {
    id: 'ai',
    label: 'APPLIED AI',
    filterLabel: 'AI builds',
    sub: 'Gemini Vision · Scikit-learn',
    anchorX: 465,
    anchorY: 195,
    labelX: 522,
    labelY: 112,
    summary: 'Piloted AgriAI crop diagnosis at 78% field accuracy & Mental Fitness models at 94%+.'
  },
  {
    id: 'fullstack',
    label: 'FULL STACK',
    filterLabel: 'Full-Stack builds',
    sub: 'React 19 · Chrome MV3 · Supabase',
    anchorX: 418,
    anchorY: 365,
    labelX: 516,
    labelY: 422,
    summary: 'Shipped ZeroDeposit, Promptive Sentry (MV3 + IndexedDB), and Civic AI with PL/pgSQL.'
  }
];

interface HeroArchitectureCanvasProps {
  onSelectDiscipline?: (category: Exclude<ProjectCategory, 'all'>) => void;
}

export function HeroArchitectureCanvas({
  onSelectDiscipline
}: HeroArchitectureCanvasProps) {
  const [activeLayer, setActiveLayer] = useState<'data' | 'ai' | 'fullstack'>('data');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const selected = CALLOUTS.find((c) => c.id === activeLayer) ?? CALLOUTS[0];

  return (
    <div
      data-testid="hero-architecture-canvas"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setPointer({ x: nx * 12, y: ny * 10 });
      }}
      onMouseLeave={() => setPointer({ x: 0, y: 0 })}
      className="relative flex h-full min-h-[460px] lg:min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[#F1EFEB] px-5 pt-6 pb-8 sm:px-10 lg:px-14"
    >
      {/* Subtle architectural paper grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(20,19,17,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />

      {/* Interactive architectural blueprint schematic */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <motion.svg
          viewBox="0 0 760 520"
          className="h-auto w-full max-w-[740px] select-none"
          animate={{ x: pointer.x, y: pointer.y }}
          transition={{ type: 'spring', stiffness: 120, damping: 24 }}
          role="img"
          aria-label="Interactive architectural systems schematic connecting Data Engineering, Applied AI, and Full Stack modules"
        >
          <defs>
            <pattern
              id="graphite-hatch"
              width="8"
              height="8"
              patternTransform="rotate(42 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="8"
                stroke="#141311"
                strokeWidth="0.7"
                strokeOpacity="0.16"
              />
            </pattern>
          </defs>

          <rect
            x="435"
            y="255"
            width="245"
            height="215"
            fill="#E5E2DA"
            opacity="0.75"
          />
          <rect
            x="220"
            y="108"
            width="260"
            height="310"
            fill="url(#graphite-hatch)"
            stroke="#141311"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          <motion.circle
            cx="380"
            cy="265"
            r="168"
            fill="none"
            stroke="#141311"
            strokeOpacity="0.18"
            strokeDasharray="4 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '380px', originY: '265px' }}
          />
          <circle
            cx="380"
            cy="265"
            r="116"
            fill="none"
            stroke="#141311"
            strokeOpacity="0.22"
            strokeWidth="1"
          />

          <path
            d="M 272 225 C 320 185, 415 180, 465 195"
            fill="none"
            stroke={activeLayer === 'data' || activeLayer === 'ai' ? '#EA4C1E' : '#141311'}
            strokeWidth="1.6"
            strokeOpacity="0.85"
            className="animate-signal-flow"
          />
          <path
            d="M 465 195 C 485 265, 460 325, 418 365"
            fill="none"
            stroke={activeLayer === 'ai' || activeLayer === 'fullstack' ? '#EA4C1E' : '#141311'}
            strokeWidth="1.6"
            strokeOpacity="0.85"
            className="animate-signal-flow"
          />
          <path
            d="M 418 365 C 345 365, 290 315, 298 225"
            fill="none"
            stroke={activeLayer === 'fullstack' || activeLayer === 'data' ? '#EA4C1E' : '#141311'}
            strokeWidth="1.6"
            strokeOpacity="0.85"
            className="animate-signal-flow"
          />

          <g transform="translate(314, 224)">
            <rect
              x="0"
              y="0"
              width="132"
              height="82"
              fill="#F1EFEB"
              stroke="#141311"
              strokeWidth="1.5"
            />
            <line x1="0" y1="26" x2="132" y2="26" stroke="#141311" strokeOpacity="0.22" />
            <text
              x="12"
              y="17"
              fill="#141311"
              fontSize="10"
              fontFamily="Fragment Mono, monospace"
            >
              CORE · B.E. CSE
            </text>
            <text
              x="12"
              y="46"
              fill="#141311"
              fontSize="12"
              fontWeight="600"
              fontFamily="Archivo, sans-serif"
            >
              Python · SQL
            </text>
            <text
              x="12"
              y="65"
              fill="#5C5952"
              fontSize="10"
              fontFamily="Fragment Mono, monospace"
            >
              ETL · AI · Full Stack
            </text>
          </g>

          {CALLOUTS.map((item) => {
            const isSelected = activeLayer === item.id;
            const offsetX = item.labelX < 300 ? item.labelX - 58 : item.labelX;
            return (
              <g
                key={item.id}
                onMouseEnter={() => setActiveLayer(item.id)}
                onClick={() => setActiveLayer(item.id)}
                className="cursor-pointer"
              >
                <line
                  x1={item.anchorX}
                  y1={item.anchorY}
                  x2={item.labelX}
                  y2={item.labelY}
                  stroke={isSelected ? '#EA4C1E' : '#141311'}
                  strokeOpacity={isSelected ? 0.95 : 0.45}
                  strokeWidth={isSelected ? 1.4 : 1}
                />
                <circle
                  cx={item.anchorX}
                  cy={item.anchorY}
                  r={isSelected ? 6 : 4}
                  fill={isSelected ? '#EA4C1E' : '#141311'}
                />
                {isSelected && (
                  <motion.circle
                    cx={item.anchorX}
                    cy={item.anchorY}
                    r={13}
                    fill="none"
                    stroke="#EA4C1E"
                    strokeWidth="1"
                    initial={{ scale: 0.7, opacity: 0.9 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    style={{ originX: `${item.anchorX}px`, originY: `${item.anchorY}px` }}
                  />
                )}

                <g transform={`translate(${offsetX}, ${item.labelY - 26})`}>
                  <rect
                    x="-6"
                    y="-12"
                    width="212"
                    height="44"
                    fill="#F1EFEB"
                    fillOpacity="0.94"
                    stroke={isSelected ? '#EA4C1E' : '#141311'}
                    strokeOpacity={isSelected ? 0.9 : 0.25}
                    strokeWidth="1"
                  />
                  <text
                    x="4"
                    y="4"
                    fill={isSelected ? '#EA4C1E' : '#141311'}
                    fontSize="11"
                    fontFamily="Fragment Mono, monospace"
                    letterSpacing="0.08em"
                  >
                    {item.label}
                  </text>
                  <text
                    x="4"
                    y="20"
                    fill="#5C5952"
                    fontSize="10"
                    fontFamily="Archivo, sans-serif"
                  >
                    {item.sub}
                  </text>
                </g>
              </g>
            );
          })}
        </motion.svg>

        <span
          aria-hidden="true"
          className="hidden sm:block absolute right-3 bottom-6 font-mono text-[11px] tracking-wider text-[#5C5952] [writing-mode:vertical-rl] rotate-180"
        >
          Mumbai · Portfolio, 2026
        </span>
      </div>

      {/* Interactive Layer Switcher & Live Caption Strip */}
      <div className="relative z-10 mt-4 flex flex-col gap-3 border-t hairline-border pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Core engineering focus">
          {CALLOUTS.map((item) => {
            const isActive = item.id === activeLayer;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLayer(item.id)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 font-mono text-[11px] tracking-wider whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                  isActive
                    ? 'bg-[#141311] text-[#F1EFEB]'
                    : 'border hairline-border text-[#5C5952] hover:text-[#141311]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col items-start gap-1.5 sm:items-end max-w-md">
          <p className="text-[13px] leading-snug text-[#5C5952] sm:text-right">
            {selected.summary}
          </p>
          {onSelectDiscipline && (
            <button
              type="button"
              onClick={() => onSelectDiscipline(selected.id)}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#EA4C1E] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
            >
              <span>Filter {selected.filterLabel}</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
