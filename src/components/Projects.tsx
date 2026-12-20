import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Layers } from 'lucide-react'
import { GithubIcon } from './BrandIcons'
import { useMemo, useState } from 'react'
import { projects } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const filterTags = Array.from(
  new Set(projects.flatMap((project) => project.stack.filter((tech) => tech !== 'OOP'))),
)

const FILTERS = ['All', ...filterTags]

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const visibleProjects = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((project) => project.stack.includes(filter)),
    [filter],
  )

  return (
    <section id="projects" className="section border-t border-line">
      <div className="container-page">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="03 - Projects"
            title="Things I have built."
            description="Four projects so far, mostly backend and mostly C++. Source is being published to GitHub - until a repository is public, this page says so."
          />

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
              {FILTERS.map((tag) => {
                const isActive = filter === tag
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setFilter(tag)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-transparent bg-accent text-[color:var(--accent-ink)]'
                        : 'border-line text-muted hover:border-line-strong hover:text-fg'
                    }`}
                  >
                    {tag}
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isExpanded = expandedId === project.id
              const detailsId = `${project.id}-details`
              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, delay: prefersReducedMotion ? 0 : index * 0.03 }}
                  className="card card-interactive flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-fg">{project.title}</h3>
                      <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                        {project.stack.join(' / ')}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                      <Layers size={16} aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{project.summary}</p>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full text-xs font-medium text-fg transition-colors hover:text-accent"
                  >
                    {isExpanded ? 'Hide details' : 'What it includes'}
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded ? (
                      <motion.div
                        key="details"
                        id={detailsId}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 space-y-2 border-l border-line pl-4">
                          {project.highlights.map((highlight) => (
                            <li key={highlight} className="text-sm leading-relaxed text-muted">
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>

                  <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-line pt-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <GithubIcon size={14} aria-hidden="true" />
                      Repository coming soon
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1 w-1 rounded-full bg-muted" aria-hidden="true" />
                      No live demo
                    </span>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>

        <Reveal delay={0.05}>
          <p className="mt-6 text-sm text-muted" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length} projects.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
