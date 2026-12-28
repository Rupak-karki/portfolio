import { Code2, Compass, Hammer, Lightbulb } from 'lucide-react'
import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { identity } from '@/lib/content'

const icons = [Code2, Hammer, Compass, Lightbulb]

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeader id="about-title" index="01" eyebrow="About" title="Behind the work" />
        <div className="about-grid">
          <p className="about-statement" data-reveal>
            I&apos;m Rupak, a computer engineering undergraduate based in Kathmandu, Nepal. I like to work across software and systems, with a focus on making complex ideas practical and useful.
            <br /><br />
            I enjoy learning by building. Whether it&apos;s developing an application, working with hardware, or exploring a new technical concept, I like breaking problems into smaller parts, understanding the fundamentals, and finding ways to make things work better.
            <br /><br />
            I&apos;m continuously working to strengthen my engineering foundations, expand my technical abilities, and build projects that solve meaningful problems.
          </p>
          <div className="about-cards" role="region" aria-label="About highlights" tabIndex={0}>
            {identity.map((item, index) => {
              const Icon = icons[index % icons.length]
              return (
                <article
                  key={item.word}
                  className="card"
                  data-spotlight
                  data-reveal
                  style={{ '--d': index } as CSSProperties}
                >
                  <div className="card-top">
                    <span className="card-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="card-index">0{index + 1}</span>
                  </div>
                  <h3>{item.word}</h3>
                  <p>{item.line}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
