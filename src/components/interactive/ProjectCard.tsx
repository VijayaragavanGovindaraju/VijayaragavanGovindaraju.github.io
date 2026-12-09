import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/data/portfolioData'
import { categoryLabels, projectPath } from '@/lib/routes'
import { ArchitecturePreview } from './ArchitectureDiagram'

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const href = projectPath(project.slug)
  return <article className="panel project-card">
    <div className="project-card-body">
      <div className="tags">{project.categories.map(category => <span className="tag category-tag" key={category}>{categoryLabels[category]}</span>)}</div>
      <h3><Link href={href}>{project.title}</Link></h3>
      <p>{project.summary}</p>
      <div className="tags">{(compact ? project.techStack.slice(0, 4) : project.techStack).map(tech => <span className="tag" key={tech}>{tech}</span>)}</div>
    </div>
    <ArchitecturePreview project={project} />
    <div className="project-actions">
      <Link href={href} className="text-link">View architecture <ArrowRight size={15} /></Link>
      {project.repoUrl && <a className="icon-button" aria-label={`${project.title} on GitHub`} href={project.repoUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /></a>}
      {project.demoUrl && <a className="button button-small" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Demo <ArrowUpRight size={15} /></a>}
    </div>
  </article>
}
