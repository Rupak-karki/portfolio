'use client'

import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { nav } from '@/lib/content'

type Theme = 'day' | 'night'
type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => unknown }

export function SiteHeader() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<Theme>('day')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'night' ? 'night' : 'day')
    const ids = nav.map((item) => item.href.slice(1))

    const update = () => {
      setScrolled(window.scrollY > 8)
      let current = ''
      for (const id of ids) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const next: Theme = theme === 'night' ? 'day' : 'night'
    const root = document.documentElement
    const apply = () => {
      root.dataset.theme = next
      try {
        localStorage.setItem('rk-theme', next)
      } catch {}
      flushSync(() => setTheme(next))
    }

    const doc = document as ViewTransitionDocument
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!doc.startViewTransition || reduceMotion) {
      apply()
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    root.style.setProperty('--vt-x', `${rect.left + rect.width / 2}px`)
    root.style.setProperty('--vt-y', `${rect.top + rect.height / 2}px`)
    doc.startViewTransition(apply)
  }

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="shell header-bar">
        <a href="#home" className="brand" aria-label="Rupak Karki, back to top">
          <span className="brand-mark">
            RK<span className="accent-dot">.</span>
          </span>
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-name">Rupak Karki</span>
        </a>

        <nav id="primary-nav" aria-label="Primary" className="primary-nav" data-open={open || undefined}>
          <ul>
            {nav.map((item, index) => {
              const id = item.href.slice(1)
              return (
                <li key={item.href} style={{ '--i': index } as React.CSSProperties}>
                  <a
                    href={item.href}
                    aria-current={active === id ? 'location' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span className="nav-index" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'night' ? 'Switch to day mode' : 'Switch to night sky mode'}
            title={theme === 'night' ? 'Day mode' : 'Night sky'}
          >
            {theme === 'night' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href="#contact" className="button button-dark header-cta" data-magnetic>
            Let&apos;s talk
            <ArrowUpRight size={15} className="icon-shift-up" />
          </a>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  )
}
