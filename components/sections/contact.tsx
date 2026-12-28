'use client'

import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { site } from '@/lib/content'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const socials = site.links.filter((link) => !link.href.startsWith('mailto:'))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-panel" data-reveal data-spotlight>
          <div className="contact-mesh" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="eyebrow">
            <span className="eyebrow-index">05</span>
            Contact
          </p>
          <h2 id="contact-title" className="contact-title">
            Let&apos;s build something <em>that lasts</em>
            <span className="accent-dot">.</span>
          </h2>
          <p className="contact-lede">
            Have a project, a role, or an idea worth exploring? My inbox is always open.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${site.email}`} className="button button-primary button-lg" data-magnetic>
              <Mail size={18} aria-hidden="true" />
              {site.email}
            </a>
            <button type="button" className="button button-ghost button-lg" onClick={copyEmail} data-magnetic>
              {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <span role="status" className="sr-only">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>
          <ul className="contact-links">
            {socials.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className="contact-link">
                  <span className="contact-link-label">{link.label}</span>
                  <span className="contact-link-detail">{link.detail}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
