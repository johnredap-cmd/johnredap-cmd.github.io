import { Briefcase, ShieldCheck, Users } from 'lucide-react'
import { experience } from '../data/content'
import type { ExperienceItem } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const kindLabels: Record<ExperienceItem['kind'], string> = {
  internship: 'Internship',
  work: 'Work',
  volunteering: 'Leadership',
}

const kindIcons = {
  internship: Briefcase,
  work: ShieldCheck,
  volunteering: Users,
} as const

export function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 - Experience"
          title="Where I have spent my time."
          description="Internships, work and volunteering, most recent first. Roles are listed by title, organisation and month - nothing here is padded with duties I did not write down."
        />

        <ol className="mt-12 space-y-3">
          {experience.map((item, index) => {
            const Icon = kindIcons[item.kind]
            const isLast = index === experience.length - 1
            return (
              <li key={item.id} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-5">
                <div className="flex flex-col items-center pt-6" aria-hidden="true">
                  <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-accent" />
                  {isLast ? null : <span className="mt-2 w-px flex-1 bg-line" />}
                </div>
                <Reveal delay={Math.min(index * 0.04, 0.2)}>
                  <div className="card card-interactive p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-base font-semibold text-fg">{item.role}</h3>
                          <p className="mt-0.5 text-sm text-muted">{item.org}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="tag">{kindLabels[item.kind]}</span>
                        <span className="font-mono text-xs text-muted">{item.period}</span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
