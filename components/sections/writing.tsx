import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { interests } from '@/lib/content'

export function Writing() {
  return (
    <section id="writing" className="section section-tinted" aria-labelledby="writing-title">
      <div className="shell">
        <SectionHeader
          id="writing-title"
          index="04"
          eyebrow="Currently exploring"
          title="Interests"
          description="Beyond the projects. Technology never stands still, and neither does learning. These are some of the areas I&apos;m currently exploring."
        />
        <ul className="interest-grid" aria-label="Current areas of interest">
          {interests.map((interest, index) => (
            <li
              key={interest.title}
              className="interest-card"
              data-spotlight
              data-reveal
              style={{ '--d': index } as CSSProperties}
            >
              <span className="interest-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{interest.title}</h3>
              <p>{interest.excerpt}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
