import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { heroBadges, profile } from '../data/content'
import { Reveal } from './Reveal'

const snapshot = [
  { label: 'Based in', value: 'Giza, Egypt' },
  { label: 'Studying', value: 'MTIS, Port Said University' },
  { label: 'Focus', value: 'Backend engineering' },
  { label: 'Learning', value: 'C#, ASP.NET Core, EF Core' },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 md:pt-20">
      <div className="grid-field absolute inset-0" aria-hidden="true" />
      <div
        className="ambient animate-drift left-[-10%] top-[-18%] h-[26rem] w-[26rem]"
        style={{ backgroundColor: 'var(--glow-a)' }}
        aria-hidden="true"
      />
      <div
        className="ambient right-[-12%] top-[8%] h-[22rem] w-[22rem]"
        style={{ backgroundColor: 'var(--glow-b)' }}
        aria-hidden="true"
      />

      <div className="container-page relative z-10 grid items-center gap-14 py-10 lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Backend Developer - Giza, Egypt
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.5rem]">
              Building Backend Systems,{' '}
              <span className="text-gradient">One Project at a Time.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Core technologies">
              {heroBadges.map((badge) => (
                <li key={badge} className="tag">
                  {badge}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                View Projects
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-ghost">
                <Mail size={16} aria-hidden="true" />
                Contact Me
              </a>
              <a href={profile.cv} download className="btn btn-quiet">
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-btn"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GithubIcon size={17} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-btn"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedinIcon size={17} aria-hidden="true" />
              </a>
              <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
              <span className="font-mono text-xs text-muted">{profile.email}</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="card relative overflow-hidden p-6 sm:p-8">
            <div
              className="ambient right-[-30%] top-[-40%] h-64 w-64 opacity-70"
              style={{ backgroundColor: 'var(--glow-a)' }}
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface font-display text-base font-semibold tracking-wide text-fg"
                  aria-hidden="true"
                >
                  JR
                </span>
                <span className="tag">Port Said University</span>
              </div>

              <p className="mt-6 font-display text-xl font-semibold text-fg">{profile.name}</p>
              <p className="mt-1 text-sm text-muted">Information Systems Student</p>

              <dl className="mt-6 space-y-3 border-t border-line pt-6">
                {snapshot.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm text-fg">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
