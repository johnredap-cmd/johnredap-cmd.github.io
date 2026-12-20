import { Award, GraduationCap } from 'lucide-react'
import { certifications, education } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="05 - Education"
          title="Degree and completed programs."
          description="Certifications listed here are finished programs only - nothing in progress and nothing planned."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                  <GraduationCap size={17} aria-hidden="true" />
                </span>
                <p className="eyebrow">Degree</p>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-fg">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm text-muted">{education.school}</p>
              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                    Period
                  </dt>
                  <dd className="text-fg">{education.period}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                    GPA
                  </dt>
                  <dd className="text-fg">{education.gpa}</dd>
                </div>
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-muted">{education.note}</p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="card h-full p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-accent">
                  <Award size={17} aria-hidden="true" />
                </span>
                <p className="eyebrow">Certifications</p>
              </div>
              <ul className="mt-5 divide-y divide-[color:var(--line)]">
                {certifications.map((certification) => (
                  <li key={certification.id} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-fg">{certification.title}</p>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm text-muted">{certification.issuer}</p>
                      <p className="font-mono text-xs text-muted">{certification.period}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
