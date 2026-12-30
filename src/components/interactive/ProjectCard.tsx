'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Lock, PanelRightOpen } from 'lucide-react'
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

  return (
    <article className="panel project-card">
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

        <div className="tags">
          {(compact ? project.techStack.slice(0, 5) : project.techStack).map(tech => (
            <span className="tag" key={tech}>{tech}</span>
          ))}
        </div>
      </div>

      <ArchitecturePreview project={project} />

      <div className="project-actions">
        {onInspect ? (
          <button type="button" className="text-link" onClick={() => onInspect(project)}>
            <PanelRightOpen size={14} /> Deep-dive drawer
          </button>
        ) : (
          <Link href={href} className="text-link">
            View architecture <ArrowRight size={15} />
          </Link>
        )}

        <Link href={href} className="button button-small" aria-label={`Open full case study for ${project.title}`}>
          Case Study <ArrowRight size={13} />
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
        {project.demoUrl && (
          <a className="button button-small" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            Demo <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </article>
  )
}
