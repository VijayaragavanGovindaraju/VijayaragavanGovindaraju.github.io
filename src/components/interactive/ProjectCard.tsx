'use client'

import { type PointerEvent, useState } from 'react'
import Link from 'next/link'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight, Github, Lock, PanelRightOpen } from 'lucide-react'
import type { Project } from '@/data/portfolioData'
import { categoryLabels, projectPath, visibilityLabels } from '@/lib/routes'
import { ArchitecturePreview } from './ArchitectureDiagram'

export function ProjectCard({
  project,
  compact = false,
  onInspect,
}: {
  project: Project
  compact?: boolean
  onInspect?: (project: Project) => void
}) {
  const href = projectPath(project.slug)
  const isPublicRepo = Boolean(project.repoUrl)
  const reduced = useReducedMotion()
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 3.5, ry: x * 4 })
  }

  return (
    <article
      className="panel project-card"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={
        reduced
          ? undefined
          : { transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
      }
    >
      <div className="project-card-body">
        <div className="project-card-top">
          <div className="tags">
            {project.categories.map(category => (
              <span className="tag category-tag" key={category}>
                {categoryLabels[category]}
              </span>
            ))}
          </div>
          <span className={`visibility-badge is-${project.visibility}`}>
            {!isPublicRepo && <Lock size={10} aria-hidden="true" />}
            {visibilityLabels[project.visibility]}
          </span>
        </div>

        <div>
          <h3><Link href={href}>{project.title}</Link></h3>
          {project.subtitle && <div className="project-subtitle">{project.subtitle}</div>}
        </div>

        <p>{project.summary}</p>

        {project.metrics.length > 0 && (
          <div className="card-metric-strip">
            {project.metrics.slice(0, 3).map(m => (
              <span key={m.label}>
                <strong>{m.value}</strong> {m.label}
              </span>
            ))}
          </div>
        )}

        <div className="tags">
          {(compact ? project.techStack.slice(0, 4) : project.techStack.slice(0, 6)).map(tech => (
            <span className="tag" key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      <ArchitecturePreview project={project} />

      <div className="project-actions">
        {onInspect ? (
          <button type="button" className="text-link" onClick={() => onInspect(project)}>
            <PanelRightOpen size={14} /> Quick Experience
          </button>
        ) : (
          <Link href={href} className="text-link">
            Open Experience <ArrowRight size={15} />
          </Link>
        )}

        <Link href={href} className="button button-small" aria-label={`Open full case study for ${project.title}`}>
          Full View <ArrowRight size={13} />
        </Link>

        {project.repoUrl && (
          <a
            className="icon-button"
            aria-label={`${project.title} public GitHub repository`}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={15} />
          </a>
        )}
      </div>
    </article>
  )
}
