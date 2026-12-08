import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, MapPin, Send, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectDiagramProps {
  project: ProjectItem;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectDiagram({ project }: ProjectDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    project.nodes[0]?.id ?? ''
  );
  const [viewMode, setViewMode] = useState<'architecture' | 'preview'>(
    'architecture'
  );

  const selectedNode =
    project.nodes.find((n) => n.id === selectedNodeId) ?? project.nodes[0];

  const showPreview = Boolean(project.hasInteractivePreview && viewMode === 'preview');

  return (
    <figure className="my-8 border hairline-border bg-[#F6F4F0] p-4 sm:p-6">
      {project.hasInteractivePreview && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-dashed hairline-border pb-3">
          <span className="font-mono text-[11px] tracking-wider text-[#5C5952]">
            {showPreview
              ? `${project.figureNumber} · interactive UI simulation`
              : `${project.figureNumber} · system architecture schematic`}
          </span>
          <div
            role="group"
            aria-label={`${project.title} view mode`}
            className="flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('architecture')}
              aria-pressed={!showPreview}
              data-testid={`view-arch-${project.id}`}
              className={`px-3 py-1 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                !showPreview
                  ? 'bg-[#141311] text-[#F1EFEB]'
                  : 'border hairline-border bg-[#F1EFEB] text-[#5C5952] hover:text-[#141311]'
              }`}
            >
              Architecture
            </button>
            <button
              type="button"
              onClick={() => setViewMode('preview')}
              aria-pressed={showPreview}
              data-testid={`view-preview-${project.id}`}
              className={`px-3 py-1 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                showPreview
                  ? 'bg-[#EA4C1E] text-[#F1EFEB]'
                  : 'border hairline-border bg-[#F1EFEB] text-[#5C5952] hover:text-[#141311]'
              }`}
            >
              Interactive Preview
            </button>
          </div>
        </div>
      )}

      {showPreview && project.id === 'promptive-sentry' ? (
        <PromptiveInteractivePreview />
      ) : showPreview && project.id === 'civic-ai' ? (
        <CivicAiInteractivePreview />
      ) : (
        <>
          {project.diagramType === 'uber-etl' && (
            <UberEtlSvg
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          )}
          {project.diagramType === 'zerodeposit' && (
            <ZeroDepositSvg
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          )}
          {project.diagramType === 'promptive-mv3' && (
            <PromptiveMv3Svg
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          )}
          {project.diagramType === 'civic-ai' && (
            <CivicAiSvg
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          )}
          {project.diagramType === 'agri-ai' && (
            <AgriAiSvg
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
            />
          )}
        </>
      )}

      {/* Interactive Node Inspector + Figure Caption */}
      <div className="mt-4 border-t border-dashed hairline-border pt-3 flex flex-col gap-2">
        {!showPreview && selectedNode && (
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-[12px]">
            <span className="font-mono text-[#EA4C1E]">
              Selected stage: {selectedNode.label} ({selectedNode.sublabel})
            </span>
            <span className="text-[#141311]/80 sm:text-right">
              {selectedNode.detail}
            </span>
          </div>
        )}
        <figcaption className="font-mono text-[11px] leading-relaxed text-[#5C5952]">
          {project.figureCaption}{' '}
          {showPreview
            ? 'Interact with the controls above to test the live UI flow.'
            : 'Click any diagram stage to inspect.'}
        </figcaption>
      </div>
    </figure>
  );
}

interface DraftingConnectorProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay?: number;
  signal?: boolean;
}

function DraftingConnector({
  x1,
  y1,
  x2,
  y2,
  delay = 0,
  signal = true
}: DraftingConnectorProps) {
  return (
    <g>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={signal ? '#EA4C1E' : '#141311'}
        strokeOpacity={signal ? 0.35 : 0.4}
        strokeWidth={signal ? 1.2 : 1.1}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: EASE_OUT_EXPO }}
      />
      {signal && (
        <motion.line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#EA4C1E"
          strokeWidth="1.5"
          className="animate-signal-flow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: delay + 0.45 }}
        />
      )}
    </g>
  );
}

interface SvgDiagramProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
}

function UberEtlSvg({ selectedNodeId, onSelectNode }: SvgDiagramProps) {
  const strokeFor = (id: string) =>
    selectedNodeId === id ? '#EA4C1E' : '#141311';

  return (
    <svg
      viewBox="0 0 760 285"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Uber Data Engineering Pipeline diagram showing NYC TLC ingestion into Azure Data Lake Gen2, PySpark on Databricks, Star Schema tables, and SQL analytics"
    >
      <text x="8" y="18" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        etl &amp; star schema flow
      </text>

      {/* Top row: Ingestion -> Storage -> Compute */}
      <g onClick={() => onSelectNode('raw')} className="cursor-pointer">
        <rect
          x="10"
          y="36"
          width="154"
          height="54"
          fill="#F1EFEB"
          stroke={strokeFor('raw')}
          strokeWidth={selectedNodeId === 'raw' ? 1.8 : 1}
        />
        <text x="20" y="57" fill="#141311" fontSize="12" fontWeight="600">
          NYC TLC Trips
        </text>
        <text x="20" y="75" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          millions of rows
        </text>
      </g>

      <DraftingConnector x1={164} y1={63} x2={210} y2={63} delay={0.1} />

      <g onClick={() => onSelectNode('adls')} className="cursor-pointer">
        <rect
          x="210"
          y="36"
          width="165"
          height="54"
          fill="#F1EFEB"
          stroke={strokeFor('adls')}
          strokeWidth={selectedNodeId === 'adls' ? 1.8 : 1}
        />
        <text x="220" y="57" fill="#141311" fontSize="12" fontWeight="600">
          Azure Data Lake Gen2
        </text>
        <text x="220" y="75" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          raw · curated zones
        </text>
      </g>

      <DraftingConnector x1={375} y1={63} x2={422} y2={63} delay={0.22} />

      <g onClick={() => onSelectNode('pyspark')} className="cursor-pointer">
        <rect
          x="422"
          y="36"
          width="178"
          height="54"
          fill="#F1EFEB"
          stroke={strokeFor('pyspark')}
          strokeWidth={selectedNodeId === 'pyspark' ? 1.8 : 1}
        />
        <text x="432" y="57" fill="#141311" fontSize="12" fontWeight="600">
          Databricks · PySpark
        </text>
        <text x="432" y="75" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          null checks · validation
        </text>
      </g>

      <DraftingConnector x1={600} y1={63} x2={634} y2={63} delay={0.3} signal={false} />
      <DraftingConnector x1={634} y1={63} x2={634} y2={145} delay={0.35} />

      {/* Star Schema Warehouse */}
      <text x="8" y="128" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        warehouse · normalized star schema
      </text>

      <g onClick={() => onSelectNode('star')} className="cursor-pointer">
        <rect
          x="10"
          y="148"
          width="136"
          height="42"
          fill="#F1EFEB"
          stroke={strokeFor('star')}
          strokeWidth="1"
        />
        <text x="20" y="173" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          dim_datetime
        </text>

        <rect
          x="10"
          y="204"
          width="136"
          height="42"
          fill="#F1EFEB"
          stroke={strokeFor('star')}
          strokeWidth="1"
        />
        <text x="20" y="229" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          dim_location
        </text>

        <rect
          x="362"
          y="204"
          width="136"
          height="42"
          fill="#F1EFEB"
          stroke={strokeFor('star')}
          strokeWidth="1"
        />
        <text x="372" y="229" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          dim_payment
        </text>

        <DraftingConnector x1={146} y1={169} x2={180} y2={188} delay={0.4} signal={false} />
        <DraftingConnector x1={146} y1={225} x2={180} y2={206} delay={0.45} signal={false} />
        <DraftingConnector x1={362} y1={225} x2={334} y2={206} delay={0.5} signal={false} />

        <rect
          x="180"
          y="162"
          width="154"
          height="66"
          fill="#141311"
          stroke={strokeFor('star')}
          strokeWidth="1.5"
        />
        <text x="192" y="188" fill="#F1EFEB" fontSize="12" fontWeight="600" fontFamily="Fragment Mono, monospace">
          fact_trips
        </text>
        <text x="192" y="208" fill="#EA4C1E" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          fare · distance · keys
        </text>
      </g>

      <g onClick={() => onSelectNode('sql')} className="cursor-pointer">
        <rect
          x="536"
          y="148"
          width="212"
          height="98"
          fill="#F1EFEB"
          stroke={strokeFor('sql')}
          strokeWidth={selectedNodeId === 'sql' ? 1.8 : 1}
        />
        <text x="548" y="170" fill="#141311" fontSize="12" fontWeight="600">
          SQL Insights Layer
        </text>
        <text x="548" y="191" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          · Peak demand windows
        </text>
        <text x="548" y="208" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          · Top pickup/dropoff zones
        </text>
        <text x="548" y="225" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          · Fare distribution splits
        </text>
      </g>
    </svg>
  );
}

function ZeroDepositSvg({ selectedNodeId, onSelectNode }: SvgDiagramProps) {
  const strokeFor = (id: string) =>
    selectedNodeId === id ? '#EA4C1E' : '#141311';

  return (
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto select-none"
      role="img"
      aria-label="ZeroDeposit architecture linking React 19 + Clerk Auth, Express orchestrator, FastAPI risk scorer, and Supabase + Gemini checklist ledger"
    >
      <text x="8" y="18" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        deposit-free rental underwriting · polyglot Express + FastAPI pipeline
      </text>

      {/* Tenant & Landlord UI */}
      <g onClick={() => onSelectNode('tenant')} className="cursor-pointer">
        <rect
          x="10"
          y="40"
          width="162"
          height="96"
          fill="#F1EFEB"
          stroke={strokeFor('tenant')}
          strokeWidth={selectedNodeId === 'tenant' ? 1.8 : 1}
        />
        <text x="20" y="68" fill="#141311" fontSize="12" fontWeight="600">
          Tenant &amp; Landlord
        </text>
        <text x="20" y="88" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          React 19 + Clerk
        </text>
        <text x="20" y="106" fill="#5C5952" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          2–10 mo cash alt
        </text>
      </g>

      <DraftingConnector x1={172} y1={88} x2={206} y2={88} delay={0.1} />

      {/* Express Orchestrator */}
      <g onClick={() => onSelectNode('express')} className="cursor-pointer">
        <rect
          x="206"
          y="40"
          width="168"
          height="96"
          fill="#F1EFEB"
          stroke={strokeFor('express')}
          strokeWidth={selectedNodeId === 'express' ? 1.8 : 1}
        />
        <text x="216" y="68" fill="#141311" fontSize="12" fontWeight="600">
          Express API
        </text>
        <text x="216" y="88" fill="#5C5952" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          server.ts orchestrator
        </text>
        <text x="216" y="106" fill="#5C5952" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          state-wise e-stamping
        </text>
      </g>

      <DraftingConnector x1={374} y1={88} x2={408} y2={88} delay={0.22} />

      {/* FastAPI Risk Scorer */}
      <g onClick={() => onSelectNode('fastapi')} className="cursor-pointer">
        <rect
          x="408"
          y="40"
          width="184"
          height="96"
          fill="#141311"
          stroke={strokeFor('fastapi')}
          strokeWidth={selectedNodeId === 'fastapi' ? 1.8 : 1}
        />
        <text x="418" y="68" fill="#F1EFEB" fontSize="12" fontWeight="600">
          FastAPI Scorer
        </text>
        <text x="418" y="88" fill="#EA4C1E" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          services/scoring_fastapi
        </text>
        <text x="418" y="106" fill="#F1EFEB" fillOpacity="0.75" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          NBFC guarantee tier
        </text>
      </g>

      <DraftingConnector x1={592} y1={88} x2={624} y2={88} delay={0.34} />

      {/* Supabase + Gemini Checklist */}
      <g onClick={() => onSelectNode('supabase')} className="cursor-pointer">
        <rect
          x="624"
          y="40"
          width="126"
          height="96"
          fill="#F1EFEB"
          stroke={strokeFor('supabase')}
          strokeWidth={selectedNodeId === 'supabase' ? 1.8 : 1}
        />
        <text x="634" y="68" fill="#141311" fontSize="12" fontWeight="600">
          Supabase
        </text>
        <text x="634" y="88" fill="#5C5952" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          Gemini audit
        </text>
        <text x="634" y="106" fill="#5C5952" fontSize="9.5" fontFamily="Fragment Mono, monospace">
          move-in ledger
        </text>
      </g>

      {/* Bottom workflow ledger */}
      <DraftingConnector x1={10} y1={164} x2={750} y2={164} delay={0.4} signal={false} />
      <rect x="10" y="180" width="234" height="48" fill="#F1EFEB" stroke="#141311" strokeOpacity="0.25" />
      <text x="22" y="201" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
        1. Tenant KYC &amp; Risk Score
      </text>
      <text x="22" y="217" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
        FastAPI deterministic tier
      </text>

      <rect x="262" y="180" width="234" height="48" fill="#F1EFEB" stroke="#141311" strokeOpacity="0.25" />
      <text x="274" y="201" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
        2. State E-Stamp Guarantee
      </text>
      <text x="274" y="217" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
        NBFC-backed rental bond
      </text>

      <rect x="514" y="180" width="236" height="48" fill="#F1EFEB" stroke="#141311" strokeOpacity="0.25" />
      <text x="526" y="201" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
        3. Move-In Evidence Log
      </text>
      <text x="526" y="217" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
        timestamped dispute shield
      </text>
    </svg>
  );
}

function PromptiveMv3Svg({ selectedNodeId, onSelectNode }: SvgDiagramProps) {
  const strokeFor = (id: string) =>
    selectedNodeId === id ? '#EA4C1E' : '#141311';

  return (
    <svg
      viewBox="0 0 760 255"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Promptive Sentry Chrome MV3 extension architecture across ChatGPT, Claude, and Gemini"
    >
      <text x="8" y="18" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        manifest v3 multi-entry architecture (crxjs + vite)
      </text>

      <g onClick={() => onSelectNode('hosts')} className="cursor-pointer">
        <rect
          x="10"
          y="36"
          width="150"
          height="136"
          fill="#F1EFEB"
          stroke={strokeFor('hosts')}
          strokeWidth={selectedNodeId === 'hosts' ? 1.8 : 1}
        />
        <text x="22" y="58" fill="#141311" fontSize="12" fontWeight="600">
          Host LLM Tabs
        </text>
        <rect x="22" y="72" width="124" height="24" fill="#EAE7E1" stroke="#141311" strokeOpacity="0.2" />
        <text x="32" y="88" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          ChatGPT
        </text>
        <rect x="22" y="102" width="124" height="24" fill="#EAE7E1" stroke="#141311" strokeOpacity="0.2" />
        <text x="32" y="118" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          Claude
        </text>
        <rect x="22" y="132" width="124" height="24" fill="#EAE7E1" stroke="#141311" strokeOpacity="0.2" />
        <text x="32" y="148" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          Gemini
        </text>
      </g>

      <DraftingConnector x1={160} y1={104} x2={206} y2={104} delay={0.1} />

      <g onClick={() => onSelectNode('content')} className="cursor-pointer">
        <rect
          x="206"
          y="64"
          width="148"
          height="80"
          fill="#F1EFEB"
          stroke={strokeFor('content')}
          strokeWidth={selectedNodeId === 'content' ? 1.8 : 1}
        />
        <text x="218" y="90" fill="#141311" fontSize="12" fontWeight="600">
          Content Script
        </text>
        <text x="218" y="110" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          prompt rewrite &amp;
        </text>
        <text x="218" y="124" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          context injection
        </text>
      </g>

      <DraftingConnector x1={354} y1={104} x2={398} y2={104} delay={0.22} />

      <g onClick={() => onSelectNode('worker')} className="cursor-pointer">
        <rect
          x="398"
          y="64"
          width="148"
          height="80"
          fill="#F1EFEB"
          stroke={strokeFor('worker')}
          strokeWidth={selectedNodeId === 'worker' ? 1.8 : 1}
        />
        <text x="410" y="90" fill="#141311" fontSize="12" fontWeight="600">
          Service Worker
        </text>
        <text x="410" y="110" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          MV3 message bus
        </text>
        <text x="410" y="124" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">
          tab synchronization
        </text>
      </g>

      <DraftingConnector x1={546} y1={104} x2={588} y2={104} delay={0.34} />

      <g onClick={() => onSelectNode('panel')} className="cursor-pointer">
        <rect
          x="588"
          y="36"
          width="160"
          height="136"
          fill="#141311"
          stroke={strokeFor('panel')}
          strokeWidth={selectedNodeId === 'panel' ? 1.8 : 1}
        />
        <text x="602" y="64" fill="#F1EFEB" fontSize="12" fontWeight="600">
          Side Panel UI
        </text>
        <text x="602" y="84" fill="#EA4C1E" fontSize="10" fontFamily="Fragment Mono, monospace">
          React 19 + TypeScript
        </text>
        <text x="602" y="106" fill="#F1EFEB" fillOpacity="0.75" fontSize="10" fontFamily="Fragment Mono, monospace">
          Zustand state store
        </text>
        <text x="602" y="124" fill="#F1EFEB" fillOpacity="0.75" fontSize="10" fontFamily="Fragment Mono, monospace">
          zero tab-switching
        </text>
      </g>

      <DraftingConnector x1={668} y1={172} x2={668} y2={196} delay={0.44} signal={false} />
      <g onClick={() => onSelectNode('idb')} className="cursor-pointer">
        <rect
          x="206"
          y="196"
          width="542"
          height="44"
          fill="#F1EFEB"
          stroke={strokeFor('idb')}
          strokeWidth={selectedNodeId === 'idb' ? 1.8 : 1}
        />
        <text x="220" y="222" fill="#141311" fontSize="11" fontFamily="Fragment Mono, monospace">
          IndexedDB Persistent Store · cross-session prompt memory &amp; structured templates
        </text>
      </g>
    </svg>
  );
}

function CivicAiSvg({ selectedNodeId, onSelectNode }: SvgDiagramProps) {
  const strokeFor = (id: string) =>
    selectedNodeId === id ? '#EA4C1E' : '#141311';

  return (
    <svg
      viewBox="0 0 760 220"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Civic AI Mumbai reporting architecture using Google Maps API and Supabase PostgreSQL"
    >
      <text x="8" y="18" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        spatial civic pipeline · 30+ community reports
      </text>

      <g onClick={() => onSelectNode('citizen')} className="cursor-pointer">
        <rect x="10" y="42" width="156" height="86" fill="#F1EFEB" stroke={strokeFor('citizen')} strokeWidth={selectedNodeId === 'citizen' ? 1.8 : 1} />
        <text x="22" y="70" fill="#141311" fontSize="12" fontWeight="600">Citizen Intake</text>
        <text x="22" y="90" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">issue + geo pin</text>
        <text x="22" y="106" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">Mumbai wards</text>
      </g>

      <DraftingConnector x1={166} y1={85} x2={208} y2={85} delay={0.1} />

      <g onClick={() => onSelectNode('maps')} className="cursor-pointer">
        <rect x="208" y="42" width="166" height="86" fill="#F1EFEB" stroke={strokeFor('maps')} strokeWidth={selectedNodeId === 'maps' ? 1.8 : 1} />
        <text x="220" y="70" fill="#141311" fontSize="12" fontWeight="600">Google Maps API</text>
        <text x="220" y="90" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">pin clustering</text>
        <text x="220" y="106" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">spatial lookup</text>
      </g>

      <DraftingConnector x1={374} y1={85} x2={416} y2={85} delay={0.22} />

      <g onClick={() => onSelectNode('supabase')} className="cursor-pointer">
        <rect x="416" y="42" width="166" height="86" fill="#F1EFEB" stroke={strokeFor('supabase')} strokeWidth={selectedNodeId === 'supabase' ? 1.8 : 1} />
        <text x="428" y="70" fill="#141311" fontSize="12" fontWeight="600">Supabase · SQL</text>
        <text x="428" y="90" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">PostgreSQL</text>
        <text x="428" y="106" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">PL/pgSQL routines</text>
      </g>

      <DraftingConnector x1={582} y1={85} x2={622} y2={85} delay={0.34} />

      <g onClick={() => onSelectNode('dashboard')} className="cursor-pointer">
        <rect x="622" y="42" width="128" height="86" fill="#141311" stroke={strokeFor('dashboard')} strokeWidth={selectedNodeId === 'dashboard' ? 1.8 : 1} />
        <text x="634" y="70" fill="#F1EFEB" fontSize="12" fontWeight="600">Ward View</text>
        <text x="634" y="90" fill="#EA4C1E" fontSize="10" fontFamily="Fragment Mono, monospace">live status</text>
        <text x="634" y="106" fill="#F1EFEB" fillOpacity="0.75" fontSize="10" fontFamily="Fragment Mono, monospace">transparency</text>
      </g>

      <text x="10" y="168" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        status flow: reported ──▶ verified ──▶ ward-assigned ──▶ resolved
      </text>
    </svg>
  );
}

function AgriAiSvg({ selectedNodeId, onSelectNode }: SvgDiagramProps) {
  const strokeFor = (id: string) =>
    selectedNodeId === id ? '#EA4C1E' : '#141311';

  return (
    <svg
      viewBox="0 0 760 205"
      className="w-full h-auto select-none"
      role="img"
      aria-label="AgriAI Gemini Vision crop diagnosis workflow piloted across 2 farms"
    >
      <text x="8" y="18" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        multimodal field diagnosis · 2 farms · 20+ leaf scans
      </text>

      <g onClick={() => onSelectNode('leaf')} className="cursor-pointer">
        <rect x="10" y="42" width="210" height="84" fill="#F1EFEB" stroke={strokeFor('leaf')} strokeWidth={selectedNodeId === 'leaf' ? 1.8 : 1} />
        <text x="24" y="72" fill="#141311" fontSize="12" fontWeight="600">Field Leaf Capture</text>
        <text x="24" y="94" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">20+ farm scans · India</text>
      </g>

      <DraftingConnector x1={220} y1={84} x2={275} y2={84} delay={0.12} />

      <g onClick={() => onSelectNode('vision')} className="cursor-pointer">
        <rect x="275" y="42" width="210" height="84" fill="#141311" stroke={strokeFor('vision')} strokeWidth={selectedNodeId === 'vision' ? 1.8 : 1} />
        <text x="289" y="72" fill="#F1EFEB" fontSize="12" fontWeight="600">Google Gemini Vision</text>
        <text x="289" y="94" fill="#EA4C1E" fontSize="10" fontFamily="Fragment Mono, monospace">lesion &amp; blight grounding</text>
      </g>

      <DraftingConnector x1={485} y1={84} x2={540} y2={84} delay={0.28} />

      <g onClick={() => onSelectNode('guidance')} className="cursor-pointer">
        <rect x="540" y="42" width="210" height="84" fill="#F1EFEB" stroke={strokeFor('guidance')} strokeWidth={selectedNodeId === 'guidance' ? 1.8 : 1} />
        <text x="554" y="72" fill="#141311" fontSize="12" fontWeight="600">Farmer Guidance</text>
        <text x="554" y="94" fill="#5C5952" fontSize="10" fontFamily="Fragment Mono, monospace">78% diagnostic accuracy</text>
      </g>

      <text x="10" y="164" fill="#5C5952" fontSize="11" fontFamily="Fragment Mono, monospace">
        1M1B Foundation Green AI Pilot · benchmarked directly on real outdoor farm scans
      </text>
    </svg>
  );
}

const PROMPTIVE_PRESETS = [
  {
    id: 'sql-review',
    title: 'PySpark ETL Audit',
    rawDraft: 'check my pyspark script for nulls and slow joins',
    rewritten:
      'Role: Staff Data Engineer. Inspect the PySpark DataFrame pipeline below for: (1) unguarded null joins on partition keys, (2) shuffle skew before fact_trips write, and (3) missing schema assertions. Output minimal diff patches.'
  },
  {
    id: 'api-contract',
    title: 'FastAPI Schema Guard',
    rawDraft: 'write validation tests for rental scoring endpoint',
    rewritten:
      'Context: FastAPI underwriting service (services/scoring_fastapi). Generate pytest edge-case fixtures covering missing income proofs, boundary deposit ratios, and deterministic JSON response codes.'
  }
];

function PromptiveInteractivePreview() {
  const [host, setHost] = useState<'ChatGPT' | 'Claude' | 'Gemini'>('Claude');
  const [presetIdx, setPresetIdx] = useState(0);
  const [injected, setInjected] = useState(false);

  const preset = PROMPTIVE_PRESETS[presetIdx];

  const handleInject = () => {
    setInjected(true);
    window.setTimeout(() => setInjected(false), 1800);
  };

  return (
    <div
      className="grid grid-cols-1 gap-4 md:grid-cols-12"
      data-testid="promptive-preview"
    >
      {/* Simulated Active Host Browser Tab */}
      <div className="border hairline-border bg-[#F1EFEB] p-4 md:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b hairline-border pb-2.5">
          <span className="font-mono text-[10px] text-[#5C5952]">
            ACTIVE BROWSER TAB
          </span>
          <div className="flex gap-1">
            {(['ChatGPT', 'Claude', 'Gemini'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setHost(tab);
                  setInjected(false);
                }}
                aria-pressed={host === tab}
                className={`px-2.5 py-1 font-mono text-[10px] transition-colors ${
                  host === tab
                    ? 'bg-[#141311] text-[#F1EFEB]'
                    : 'border hairline-border text-[#5C5952] hover:text-[#141311]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <div className="font-mono text-[11px] text-[#5C5952]">
            {host} prompt composer (DOM adapter synced)
          </div>
          <div className="min-h-[96px] border hairline-border bg-[#EAE7E1]/60 p-3 font-mono text-[11px] leading-relaxed text-[#141311]">
            {injected ? (
              <span className="text-[#141311]">{preset.rewritten}</span>
            ) : (
              <span className="text-[#5C5952]">{preset.rawDraft}</span>
            )}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5952]">
            <span>
              Status:{' '}
              <strong className="font-normal text-[#EA4C1E]">
                {injected ? `Injected into ${host}` : 'Listening via Content Script'}
              </strong>
            </span>
            <span>IndexedDB · synced</span>
          </div>
        </div>
      </div>

      {/* Simulated MV3 Side Panel */}
      <div className="border border-[#141311] bg-[#141311] p-4 text-[#F1EFEB] md:col-span-5">
        <div className="flex items-center justify-between border-b border-[#F1EFEB]/15 pb-2.5">
          <span className="font-mono text-[10px] tracking-wider text-[#EA4C1E]">
            PROMPTIVE MV3 PANEL
          </span>
          <span className="font-mono text-[10px] text-[#9E9A90]">Zustand</span>
        </div>

        <div className="mt-3 flex gap-1.5">
          {PROMPTIVE_PRESETS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPresetIdx(idx);
                setInjected(false);
              }}
              aria-pressed={presetIdx === idx}
              className={`px-2.5 py-1 font-mono text-[10px] transition-colors ${
                presetIdx === idx
                  ? 'bg-[#EA4C1E] text-[#F1EFEB]'
                  : 'border border-[#F1EFEB]/20 text-[#9E9A90] hover:text-[#F1EFEB]'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-[#F1EFEB]/85">
          {preset.rewritten}
        </p>

        <button
          type="button"
          onClick={handleInject}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#F1EFEB] px-3 py-2 font-mono text-[11px] font-medium text-[#141311] transition-colors hover:bg-[#EA4C1E] hover:text-[#F1EFEB]"
        >
          {injected ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Injected to {host}</span>
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Rewrite &amp; Inject to {host}</span>
              <Send className="h-3 w-3" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

const CIVIC_WARDS = [
  {
    ward: 'K/West · Andheri',
    issue: 'Stormwater drain blockage near station road',
    status: 'Resolved',
    count: 11,
    x: 92,
    y: 52
  },
  {
    ward: 'G/North · Dadar',
    issue: 'Streetlight outage along Shivaji Park lane',
    status: 'In Progress',
    count: 9,
    x: 158,
    y: 108
  },
  {
    ward: 'Nerul · Navi Mumbai',
    issue: 'Road surface pothole cluster at Sector 19',
    status: 'Verified',
    count: 12,
    x: 248,
    y: 136
  }
];

function CivicAiInteractivePreview() {
  const [selectedWardIdx, setSelectedWardIdx] = useState(0);
  const activeWard = CIVIC_WARDS[selectedWardIdx];

  return (
    <div
      className="grid grid-cols-1 gap-4 md:grid-cols-12"
      data-testid="civic-preview"
    >
      {/* Stylized Spatial Pin Map */}
      <div className="border hairline-border bg-[#F1EFEB] p-4 md:col-span-6">
        <div className="flex items-center justify-between border-b hairline-border pb-2">
          <span className="font-mono text-[10px] text-[#5C5952]">
            MUMBAI SPATIAL PIN LAYER
          </span>
          <span className="font-mono text-[10px] text-[#EA4C1E]">
            32 Reports Live
          </span>
        </div>

        <svg
          viewBox="0 0 320 170"
          className="mt-3 w-full h-auto border hairline-border bg-[#EAE7E1]/50"
          role="img"
          aria-label="Interactive Mumbai civic report pin preview"
        >
          <g stroke="#141311" strokeOpacity="0.1" strokeWidth="1">
            <line x1="0" y1="42" x2="320" y2="42" />
            <line x1="0" y1="85" x2="320" y2="85" />
            <line x1="0" y1="128" x2="320" y2="128" />
            <line x1="80" y1="0" x2="80" y2="170" />
            <line x1="160" y1="0" x2="160" y2="170" />
            <line x1="240" y1="0" x2="240" y2="170" />
          </g>

          {CIVIC_WARDS.map((item, idx) => {
            const active = idx === selectedWardIdx;
            return (
              <g
                key={item.ward}
                onClick={() => setSelectedWardIdx(idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={item.x}
                  cy={item.y}
                  r={active ? 13 : 9}
                  fill={active ? '#EA4C1E' : '#141311'}
                  fillOpacity={active ? 0.2 : 0.08}
                />
                <circle
                  cx={item.x}
                  cy={item.y}
                  r={5}
                  fill={active ? '#EA4C1E' : '#141311'}
                />
                <text
                  x={item.x + 10}
                  y={item.y + 4}
                  fill="#141311"
                  fontSize="9.5"
                  fontFamily="Fragment Mono, monospace"
                >
                  {item.ward.split(' · ')[1]} ({item.count})
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Ward PL/pgSQL Ledger */}
      <div className="border hairline-border bg-[#F1EFEB] p-4 md:col-span-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b hairline-border pb-2">
            <span className="font-mono text-[10px] text-[#5C5952]">
              WARD LEDGER (PL/pgSQL ROLLUP)
            </span>
            <span className="font-mono text-[10px] text-[#141311]">
              Supabase
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {CIVIC_WARDS.map((item, idx) => {
              const active = idx === selectedWardIdx;
              return (
                <button
                  key={item.ward}
                  type="button"
                  onClick={() => setSelectedWardIdx(idx)}
                  aria-pressed={active}
                  className={`w-full text-left border p-2.5 transition-colors ${
                    active
                      ? 'border-[#EA4C1E] bg-[#EAE7E1]'
                      : 'hairline-border bg-[#F1EFEB] hover:border-[#141311]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[#141311]">
                      <MapPin className="h-3 w-3 text-[#EA4C1E]" aria-hidden="true" />
                      {item.ward}
                    </span>
                    <span className="text-[#EA4C1E]">{item.status}</span>
                  </div>
                  <p className="mt-1 text-[12px] text-[#5C5952]">{item.issue}</p>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-3 border-t border-dashed hairline-border pt-2 font-mono text-[10px] text-[#5C5952]">
          Active cluster: {activeWard.ward} · {activeWard.count} verified pins
        </p>
      </div>
    </div>
  );
}
