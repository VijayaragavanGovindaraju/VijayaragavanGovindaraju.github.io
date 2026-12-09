import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { ArchitectureDiagram, FlowWalkthrough } from '@/components/interactive/ArchitectureDiagram'
import { categoryLabels, pageMetadata, projectPath, skillPath } from '@/lib/routes'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => data.projects.map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => pageMetadata(projectPath((await params).slug))

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = data.projects.findIndex(project => project.slug === slug)
  const project = data.projects[index]
  if (!project) notFound()
  const previous = data.projects[index - 1]
  const next = data.projects[index + 1]

  return <div className="page-content project-detail">
    <header className="page-heading">
      <div className="tags">{project.categories.map(category => <span className="tag category-tag" key={category}>{categoryLabels[category]}</span>)}</div>
      <h1>{project.title}</h1><p>{project.summary}</p>
      <div className="button-row">
        {project.repoUrl && <a href={project.repoUrl} className="button" target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>}
        {project.demoUrl && <a href={project.demoUrl} className="button button-primary" target="_blank" rel="noopener noreferrer">Open live demo <ArrowUpRight size={14} /></a>}
      </div>
    </header>
    <ArchitectureDiagram project={project} />
    <div className="split-panels">
      {project.problem && <section className="panel detail-panel"><h2>Problem</h2><p>{project.problem}</p></section>}
      {project.solution && <section className="panel detail-panel"><h2>Solution</h2><p>{project.solution}</p></section>}
    </div>
    {project.decisions.length > 0 && <section><h2 className="section-heading">Engineering decisions</h2>
      <div className="split-panels">{project.decisions.map(decision => <article className="panel detail-panel" key={decision.title}><h3>{decision.title}</h3><p>{decision.detail}</p></article>)}</div>
    </section>}
    {project.features.length > 0 && <section className="panel detail-panel"><h2>Features</h2><ul className="detail-list">
      {project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>}
    {project.metrics.length > 0 && <section className="panel detail-panel"><h2>Project metrics</h2><dl className="project-metrics">
      {project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl></section>}
    {project.techStack.length > 0 && <section className="panel detail-panel"><h2>Tech stack</h2><div className="tags">
      {project.techStack.map(tech => <Link className="tag tag-link" key={tech} href={skillPath(tech)}>{tech}</Link>)}</div>
    </section>}
    <FlowWalkthrough project={project} />
    {project.screenshot && <section className="panel detail-panel"><h2>Project screenshot</h2><Image
      src={project.screenshot.image} width={project.screenshot.width} height={project.screenshot.height} alt={`${project.title} screenshot`} /></section>}
    {(previous || next) && <nav aria-label="Adjacent projects" className="adjacent-projects">
      {previous && <Link className="panel" href={projectPath(previous.slug)}><span className="eyebrow"><ArrowLeft size={14} /> Previous</span>{previous.title}</Link>}
      {next && <Link className="panel" href={projectPath(next.slug)}><span className="eyebrow">Next <ArrowRight size={14} /></span>{next.title}</Link>}
    </nav>}
  </div>
}
