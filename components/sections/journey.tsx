import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { journey } from '@/lib/content'

export function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="shell">
        <SectionHeader
          id="journey-title"
          index="03"
          eyebrow="Journey"
          title="The path so far"
          description="Each chapter built on the one before it. The next ones are still being written."
        />
        <ol className="timeline">
          {journey.map((step, index) => (
            <li
              key={step.period}
              className="timeline-item"
              data-future={step.future || undefined}
              data-spotlight
              data-reveal
              style={{ '--d': index } as CSSProperties}
            >
              <span className="timeline-node" aria-hidden="true" />
              <p className="timeline-period">{step.period}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
