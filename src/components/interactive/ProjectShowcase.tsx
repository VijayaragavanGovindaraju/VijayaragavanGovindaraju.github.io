'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react'
import { portfolioData as data, type Project } from '@/data/portfolioData'
import { categoryLabels, projectPath, skillPath, visibilityLabels } from '@/lib/routes'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { Modal } from './Modal'
import { ProjectCard } from './ProjectCard'

export function ProjectDeepDiveDrawer({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  return (
    <Modal title={project.title} onClose={onClose} className="project-drawer">
      <div className="drawer-body">
        <div className="tags">
          <span className={`visibility-badge is-${project.visibility}`}>
            {!project.repoUrl && <Lock size={10} aria-hidden="true" />}
            {visibilityLabels[project.visibility]}
          </span>
          {project.categories.map(category => (
            <span className="tag category-tag" key={category}>
              {categoryLabels[category]}
            </span>
          ))}
        </div>

        <p className="drawer-summary">{project.summary}</p>

        <div className="button-row">
          <Link className="button button-primary" href={projectPath(project.slug)} onClick={onClose}>
            Full Case Study Page <ArrowRight size={15} />
          </Link>
          {project.repoUrl && (
            <a className="button" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Github size={15} /> Public GitHub <ArrowUpRight size={14} />
            </a>
          )}
        </div>

        {project.metrics.length > 0 && (
          <dl className="project-metrics panel" style={{ padding: 14 }}>
            {project.metrics.map(metric => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ArchitectureDiagram project={project} />

        <div className="split-panels">
          <section className="panel detail-panel">
            <h3>Problem</h3>
            <p>{project.problem}</p>
          </section>
          <section className="panel detail-panel">
            <h3>Architecture Solution</h3>
            <p>{project.solution}</p>
          </section>
        </div>

        {project.features.length > 0 && (
          <section className="panel detail-panel">
            <h3>Key Highlights</h3>
            <ul className="detail-list">
              {project.features.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="panel detail-panel">
          <h3>Tech Stack</h3>
          <div className="tags">
            {project.techStack.map(tech => (
              <Link className="tag tag-link" key={tech} href={skillPath(tech)} onClick={onClose}>
                {tech}
              </Link>
            ))}
          </div>
        </section>

        {!project.repoUrl && (
          <p className="eyebrow">
            No private URL or confidential client identifiers exposed — architecture summary only.
          </p>
        )}
      </div>
    </Modal>
  )
}

export function FeaturedProjectsShowcase() {
  const [selected, setSelected] = useState<Project | null>(null)
  const featured = data.projects.filter(project => project.featured)

  return (
    <section id="projects" aria-labelledby="projects-showcase-heading">
      <div className="section-header">
        <div>
          <span className="eyebrow">Builder Center Case Studies</span>
          <h2 id="projects-showcase-heading">Featured Systems &amp; Architectures</h2>
          <p>Public repositories link directly to GitHub. Active builds, research highlights, private architectures, and sanitized case studies expose high-level topology only.</p>
        </div>
        <Link className="text-link" href="/projects">
          Full Catalog ({data.projects.length}) <ArrowRight size={15} />
        </Link>
      </div>

      <div className="project-grid">
        {featured.map(project => (
          <ProjectCard key={project.slug} project={project} compact onInspect={setSelected} />
        ))}
      </div>

      {selected && <ProjectDeepDiveDrawer project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
