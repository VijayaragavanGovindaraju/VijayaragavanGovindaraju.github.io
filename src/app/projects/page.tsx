import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { ProjectCatalog } from '@/components/interactive/ProjectCatalog'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/projects')

export default function ProjectsPage() {
  if (!data.projects.length) notFound()
  return (
    <div className="page-content">
      <header className="page-heading">
        <span className="eyebrow">8 Curated Builds · Public &amp; Sanitized Architectures</span>
        <h1>Projects</h1>
        <p>
          Explore every shipped system with its own interactive domain simulation and compact fit-to-view architecture diagram. Public repositories link directly to GitHub; private architectures expose sanitized topology only.
        </p>
      </header>
      <Suspense fallback={<p role="status">Loading projects…</p>}>
        <ProjectCatalog />
      </Suspense>
    </div>
  )
}
