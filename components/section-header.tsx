import type { ReactNode } from 'react'

type SectionHeaderProps = {
  id: string
  index: string
  eyebrow: string
  title: string
  description?: string
  aside?: ReactNode
}

export function SectionHeader({ id, index, eyebrow, title, description, aside }: SectionHeaderProps) {
  return (
    <div className="section-header" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        {eyebrow}
      </p>
      <div className="section-title-row">
        <h2 id={id} className="section-title">
          {title}
          <span className="accent-dot">.</span>
        </h2>
        {aside}
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
