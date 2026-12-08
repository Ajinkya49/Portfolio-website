import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';
import { filterProjects, formatProjectCountLabel } from '../utils/navigation';
import { ProjectDiagram } from './ProjectDiagrams';
import { DraftingRule } from './DraftingRule';

interface ProjectsSectionProps {
  category: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ai', label: 'AI' }
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectsSection({
  category,
  onCategoryChange
}: ProjectsSectionProps) {
  const visibleProjects = filterProjects(PROJECTS, category);

  const jumpToProject = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="work"
      aria-label="Projects"
      className="border-b hairline-border bg-[#F1EFEB]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sticky Left Rail (34%) */}
        <div className="border-b lg:border-b-0 lg:border-r hairline-border px-5 py-10 sm:px-8 lg:col-span-4 lg:px-10 lg:py-14">
          <div className="lg:sticky lg:top-[88px]">
            <h2 className="font-mono text-[12px] tracking-[0.14em] text-[#141311]">
              PROJECTS
            </h2>
            <p className="mt-2 font-mono text-[12px] text-[#5C5952]" data-testid="project-count">
              {formatProjectCountLabel(visibleProjects.length)}
            </p>

            {/* Interactive Category Filter Bar */}
            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="mt-6 flex flex-wrap gap-1.5"
            >
              {FILTER_OPTIONS.map((opt) => {
                const isActive = category === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onCategoryChange(opt.id)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#EA4C1E] ${
                      isActive
                        ? 'bg-[#141311] text-[#F1EFEB]'
                        : 'border hairline-border text-[#5C5952] hover:text-[#141311]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <DraftingRule className="mt-7" />

            {/* Project Jump Links */}
            <ul className="space-y-2.5 pt-5">
              {visibleProjects.map((project, idx) => (
                <li key={project.id}>
                  <a
                    href={`#${project.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      jumpToProject(project.id);
                    }}
                    className="group flex items-baseline justify-between gap-3 text-[13px] font-mono text-[#5C5952] transition-colors hover:text-[#141311]"
                  >
                    <span className="truncate group-hover:underline underline-offset-4">
                      {String(idx + 1).padStart(2, '0')} · {project.title}
                    </span>
                    <span className="shrink-0 text-[11px] text-[#8C8880] group-hover:text-[#EA4C1E]">
                      {project.figureNumber}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Monograph Column (66%) */}
        <div className="px-5 py-10 sm:px-8 lg:col-span-8 lg:px-14 lg:py-14">
          <AnimatePresence mode="popLayout">
            <div className="space-y-20">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  id={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                  className="scroll-mt-24"
                >
                  {idx > 0 && <DraftingRule className="mb-8" />}

                  {/* Project Header Split */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
                    <div className="md:col-span-6">
                      <h3 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#141311] text-balance">
                        {project.title}
                      </h3>
                    </div>

                    <div className="md:col-span-6 space-y-3">
                      <p className="text-[16px] leading-[1.55] text-[#141311]">
                        {project.tagline}
                      </p>
                      <p className="font-mono text-[12px] leading-relaxed text-[#5C5952]">
                        {project.stack.join(' · ')} · {project.dateLabel}
                      </p>
                      {(project.githubUrl || project.liveUrl) && (
                        <div className="flex flex-wrap items-center gap-5">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-[#141311]/40 pb-0.5 text-[13px] font-medium text-[#141311] transition-colors hover:border-[#EA4C1E] hover:text-[#EA4C1E]"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border-b border-[#EA4C1E]/55 pb-0.5 text-[13px] font-medium text-[#EA4C1E] transition-colors hover:border-[#EA4C1E]"
                            >
                              <span>{project.liveLabel ?? 'Live App'}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Interactive Architectural Diagram */}
                  <ProjectDiagram project={project} />

                  <DraftingRule />

                  {/* Structured Problem / Built / Decision / Outcome Ledger */}
                  <dl className="divide-y divide-[#141311]/13">
                    <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
                      <dt className="font-mono text-[11px] tracking-[0.12em] text-[#5C5952] md:col-span-4">
                        PROBLEM
                      </dt>
                      <dd className="text-[15px] leading-[1.65] text-[#141311]/90 md:col-span-8">
                        {project.problem}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
                      <dt className="font-mono text-[11px] tracking-[0.12em] text-[#5C5952] md:col-span-4">
                        WHAT I BUILT
                      </dt>
                      <dd className="md:col-span-8">
                        <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#141311]/90">
                          {project.whatIBuilt.map((bullet) => (
                            <li key={bullet} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="select-none font-mono text-[#8C8880]"
                              >
                                –
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
                      <dt className="font-mono text-[11px] tracking-[0.12em] text-[#5C5952] md:col-span-4">
                        THE DECISION
                      </dt>
                      <dd className="space-y-2 md:col-span-8">
                        <p className="text-[20px] font-medium leading-snug tracking-tight text-[#141311]">
                          {project.decisionTitle}
                        </p>
                        <p className="text-[15px] leading-[1.65] text-[#5C5952]">
                          {project.decisionBody}
                        </p>
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12">
                      <dt className="font-mono text-[11px] tracking-[0.12em] text-[#5C5952] md:col-span-4">
                        OUTCOME
                      </dt>
                      <dd className="space-y-4 md:col-span-8">
                        <p className="text-[15px] leading-[1.65] text-[#141311]/90">
                          {project.outcomeSummary}
                        </p>
                        <table className="w-full border-t hairline-border text-left">
                          <tbody className="divide-y divide-[#141311]/13">
                            {project.metrics.map((metric) => (
                              <tr key={metric.label}>
                                <td className="w-36 py-2.5 pr-4 font-mono text-[14px] font-medium tabular-nums text-[#141311]">
                                  {metric.value}
                                </td>
                                <td className="py-2.5 text-[14px] text-[#5C5952]">
                                  {metric.label}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </dd>
                    </div>
                  </dl>
                </motion.article>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
