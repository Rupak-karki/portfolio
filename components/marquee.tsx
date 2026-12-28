import { Asterisk } from 'lucide-react'
import { focusAreas } from '@/lib/content'

export function Marquee() {
  return (
    <section className="marquee" aria-label="Areas of focus">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="marquee-list" aria-hidden={copy === 1 || undefined}>
            {focusAreas.map((area) => (
              <li key={area}>
                {area}
                <Asterisk size={20} strokeWidth={2.5} aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
