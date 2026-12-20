import { Code2, GraduationCap, Layers, Wrench } from 'lucide-react'
import { skillGroups } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const icons = {
  worked: Code2,
  learning: GraduationCap,
  tools: Wrench,
  familiar: Layers,
} as const

export function Skills() {
  return (
    <section id="skills" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="02 - Skills"
          title="What I have built with, and what I am learning now."
          description="No ratings and no percentages - just an honest split between tools I have used in projects and the stack I am working through."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = icons[group.id as keyof typeof icons] ?? Code2
            return (
              <Reveal key={group.id} delay={index * 0.05}>
                <div className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-fg">{group.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{group.note}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
            C++ is where most of my project work lives. The .NET list is coursework and
            self-study in progress, not production experience yet.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
