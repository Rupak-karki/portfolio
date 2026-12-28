import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { SectionHeader } from '@/components/section-header'
import { projects } from '@/lib/content'

export function Work() {
  return (
    <section id="work" className="section section-tinted" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeader
          id="work-title"
          index="02"
          eyebrow="Selected work"
          title="Things I've built"
          description="A small, considered set of projects across product, systems, and research."
          aside={<span className="section-count">{String(projects.length).padStart(2, '0')} projects</span>}
        />
        <div className="work-grid">
          {projects.map((project, index) => (
            <article
              key={project.index}
              className={index === 0 ? 'project project-featured' : 'project'}
              data-reveal
              style={{ '--d': index } as CSSProperties}
            >
              < a
                className="project-card"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.linkLabel}: ${project.title}`}
                data-tilt
                data-spotlight
                data-cursor-label="View"
              >
                <div className="project-media">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes={index === 0 ? '(max-width: 860px) 100vw, 58vw' : '(max-width: 860px) 100vw, 40vw'}
                  />
                  <span className="project-number" aria-hidden="true">
                    {project.index}
                  </span>
                </div>
                <div className="project-body">
                  <p className="project-meta">
                    <span>{project.kind}</span>
                    <span>{project.year}</span>
                  </p>
                  <h3>{project.title}</h3>
                  <p className="project-lede">{project.lede}</p>
                  <div className="project-story">
                    <p>{project.story}</p>
                  </div>
                  <span className="project-cta">
                    {project.linkLabel}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
