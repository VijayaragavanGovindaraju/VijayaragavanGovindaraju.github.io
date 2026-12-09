import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { ProjectCatalog } from '@/components/interactive/ProjectCatalog'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/projects')

export default function ProjectsPage() {
  if (!data.projects.length) notFound()
  return <div className="page-content">
    <header className="page-heading"><h1>Build Catalog</h1><p>Explore project decisions, technology stacks and system architecture.</p></header>
    <Suspense fallback={<p role="status">Loading projects…</p>}><ProjectCatalog /></Suspense>
  </div>
}
