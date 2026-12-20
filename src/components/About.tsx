import { Braces, CheckCircle2, Database, GraduationCap, MapPin } from 'lucide-react'
import { certifications, counts, education, experience, profile, projects } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

const paragraphs = [
  "I'm an Information Systems student at Port Said University, finishing a BSc in Management Technology and Information Systems in July 2027. Most of what I build starts with the same question: how should the data be structured, and what happens when something goes wrong?",
  'I work mainly in C++ and PHP with MySQL, and I am currently learning the C# and .NET stack: ASP.NET Core, Entity Framework Core, SQL Server and REST APIs, plus the architecture that keeps a system maintainable as it grows.',
  'Alongside my degree I completed an NTI full stack PHP scholarship supported by ITIDA and three summer internships in 2026 at CIB, EGBANK and Banque Misr. I care about clean code, clear structure and finishing what I start.',
]

const principles = [
  'Model the data before writing the interface',
  'Keep functions small and names honest',
  'Prefer readable code over clever code',
]

const stats = [
  { label: 'Projects built', value: String(counts.projects), detail: `${projects.filter((p) => p.stack.includes('C++')).length} in C++, ${projects.filter((p) => p.stack.includes('PHP')).length} in PHP` },
  { label: 'Internships', value: String(counts.internships), detail: 'Summer 2026' },
  { label: 'Certifications', value: String(counts.certifications), detail: 'Completed programs' },
]

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="01 - About"
          title="Systems thinking, built from the ground up."
          description="A short version of how I got here and what I am working towards."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="space-y-5">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.05}>
                <p className="text-base leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => (
                  <li key={stat.label} className="card p-5">
                    <p className="font-display text-3xl font-semibold text-fg">{stat.value}</p>
                    <p className="mt-1 text-sm text-fg">{stat.label}</p>
                    <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted">
                      {stat.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-7">
              <p className="eyebrow">At a glance</p>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <GraduationCap size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-fg">{education.degree}</span>
                    <span className="text-muted">{education.school}</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-fg">{profile.location}</span>
                    <span className="text-muted">Arabic (native), English (intermediate)</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Database size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-fg">Backend focus</span>
                    <span className="text-muted">C++, PHP and MySQL today, .NET next</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Braces size={17} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <span className="block text-fg">
                      {certifications.length} completed programs
                    </span>
                    <span className="text-muted">
                      NTI, Aspire Leaders Program, Programming Advices
                    </span>
                  </span>
                </li>
              </ul>

              <div className="mt-6 border-t border-line pt-5">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                  How I work
                </p>
                <ul className="mt-3 space-y-2">
                  {principles.map((principle) => (
                    <li key={principle} className="flex items-start gap-2 text-sm text-muted">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      {principle}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 font-mono text-[0.7rem] text-muted">
                {experience.length} roles and programs on this page
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
