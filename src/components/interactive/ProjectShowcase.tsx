'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react'
import { portfolioData as data, type Project } from '@/data/portfolioData'
import { categoryLabels, projectPath, skillPath, visibilityLabels } from '@/lib/routes'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { ProjectDomainExperience } from './ProjectExperiences'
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
          <Link className="button button-primary button-small" href={projectPath(project.slug)} onClick={onClose}>
            Dedicated Page <ArrowRight size={14} />
          </Link>
          {project.repoUrl && (
            <a className="button button-small" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Github size={14} /> Public GitHub <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        <ProjectDomainExperience project={project} />

        <ArchitectureDiagram project={project} />

        <div className="split-panels">
          <section className="panel detail-panel">
            <h3>Problem</h3>
            <p>{project.problem}</p>
          </section>
          <section className="panel detail-panel">
            <h3>Solution</h3>
            <p>{project.solution}</p>
          </section>
        </div>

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
            No private URL or confidential client names exposed — sanitized architecture summary only.
          </p>
        )}
      </div>
    </Modal>
  )
}

export function FeaturedProjectsShowcase({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const featured = data.projects.filter(project => project.featured).slice(0, limit ?? data.projects.length)

  return (
    <section id="projects" aria-labelledby="projects-showcase-heading">
      <div className="section-header">
        <div>
          <span className="eyebrow">Built Systems</span>
          <h2 id="projects-showcase-heading">Featured Projects</h2>
          <p>Click Quick Experience for an interactive domain simulation &amp; fit-to-view architecture diagram.</p>
        </div>
        <Link className="text-link" href="/projects">
          All {data.projects.length} Projects <ArrowRight size={15} />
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
