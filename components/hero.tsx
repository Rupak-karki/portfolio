'use client'

import { ArrowDown, ArrowDownRight } from 'lucide-react'
import type { PointerEvent } from 'react'

export function Hero() {
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
    event.currentTarget.style.setProperty('--px', x.toFixed(3))
    event.currentTarget.style.setProperty('--py', y.toFixed(3))
  }

  const handleLeave = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--px', '0')
    event.currentTarget.style.setProperty('--py', '0')
  }

  return (
    <section
      id="home"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="hero-watermark" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            COMPUTER ENGINEERING UNDERGRADUATE · KATHMANDU, NEPAL
          </p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-word">Rupak</span>
            <span className="hero-word">Karki<span className="accent-text">.</span></span>
          </h1>
          <p className="hero-role">Build software, ideas and meaningful work.</p>
          <p className="hero-lede">
            <span className="sr-only">
              I&apos;m a computer engineering undergraduate interested in creating useful software, exploring connected systems, and understanding how technology works beneath the surface. I build thoughtful software, systems, ideas, and experiences.
            </span>
            <span aria-hidden="true">
              I&apos;m a computer engineering undergraduate interested in creating useful software, exploring connected systems, and understanding how technology works beneath the surface.
              <span className="hero-lede-tagline">
                I build thoughtful{' '}
                <span className="rotator">
                  <span className="rotator-track">
                    <span>software</span>
                    <span>systems</span>
                    <span>ideas</span>
                    <span>experiences</span>
                    <span>software</span>
                  </span>
                </span>.
              </span>
            </span>
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work" data-magnetic>
              Explore my work <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-ghost" href="#about" data-magnetic>
              A little about me <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="shell hero-foot">
        <a href="#about" className="scroll-cue">
          <span className="scroll-cue-line" aria-hidden="true" />
          A bit more about me
        </a>
      </div>
    </section>
  )
}
