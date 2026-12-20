import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { navItems, profile } from '../data/content'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5" aria-label="Back to top">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface font-display text-xs font-semibold text-fg">
                JR
              </span>
              <span className="text-sm font-semibold text-fg">{profile.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Information Systems student and backend developer. Building systems that are easy to
              reason about.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-btn"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <GithubIcon size={16} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="icon-btn"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <LinkedinIcon size={16} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Send an email">
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Sections</p>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-quiet text-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-quiet inline-flex items-center gap-1 text-sm"
                >
                  GitHub
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-quiet inline-flex items-center gap-1 text-sm"
                >
                  LinkedIn
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.cv} download className="link-quiet inline-flex items-center gap-1 text-sm">
                  Download CV
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, Vite, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
