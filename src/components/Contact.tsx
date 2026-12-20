import { Check, Copy, Mail, Send } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../data/content'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copyEmail = async () => {
    const confirmCopied = () => {
      setCopied(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    }

    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable')
      await navigator.clipboard.writeText(profile.email)
      confirmCopied()
    } catch {
      // Older browsers and non-secure contexts still get a working copy button.
      const helper = document.createElement('textarea')
      helper.value = profile.email
      helper.setAttribute('readonly', '')
      helper.style.position = 'fixed'
      helper.style.opacity = '0'
      document.body.appendChild(helper)
      helper.select()
      try {
        document.execCommand('copy')
        confirmCopied()
      } catch {
        setCopied(false)
      }
      document.body.removeChild(helper)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      form.name ? `Portfolio message from ${form.name}` : 'Portfolio message',
    )
    const body = encodeURIComponent(
      `${form.message}\n\n---\nFrom: ${form.name || 'Not given'}${
        form.email ? ` (${form.email})` : ''
      }`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section border-t border-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="06 - Contact"
          title="Let's build something."
          description="Open to backend internships, junior roles and projects worth the effort. Email is the fastest way to reach me."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="card flex h-full flex-col p-6 sm:p-7">
              <p className="eyebrow">Direct</p>

              <div className="mt-5 flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-display text-lg font-medium text-fg transition-colors hover:text-accent sm:text-xl"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="icon-btn shrink-0"
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  title={copied ? 'Copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={16} aria-hidden="true" />
                  ) : (
                    <Copy size={16} aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="mt-2 h-4 text-xs text-muted" aria-live="polite">
                {copied ? 'Copied to clipboard.' : ''}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  <GithubIcon size={16} aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-ghost"
                >
                  <LinkedinIcon size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              </div>

              <div className="mt-auto space-y-2 border-t border-line pt-5 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <Mail size={15} className="text-accent" aria-hidden="true" />
                  Based in {profile.location}
                </p>
                <p className="text-xs leading-relaxed">
                  Email reaches me directly. Arabic and English both work.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <form onSubmit={handleSubmit} className="card p-6 sm:p-7" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-fg">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    className="field"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-fg">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    className="field"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-fg">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="field resize-y"
                  placeholder="Tell me what you are working on."
                />
              </div>

              <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
                <Send size={16} aria-hidden="true" />
                Open in email app
              </button>

              <p className="mt-4 rounded-xl border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
                This page has no backend. Submitting opens your email app with this message already
                filled in and addressed to {profile.email} - nothing is sent from this site. You can
                also copy the address and write from wherever you like.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
