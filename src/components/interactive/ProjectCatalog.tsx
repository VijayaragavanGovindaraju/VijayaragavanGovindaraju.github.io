'use client'

import { useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { LayoutGrid, List } from 'lucide-react'
import { portfolioData as data, type Project } from '@/data/portfolioData'
import { categoryLabels } from '@/lib/routes'
import { ProjectCard } from './ProjectCard'
import { ProjectDeepDiveDrawer } from './ProjectShowcase'

const categories = Object.entries(categoryLabels).filter(([category]) =>
  data.projects.some(project => project.categories.some(value => value === category))
)

export function ProjectCatalog() {
  const search = useSearchParams()
  const path = usePathname()
  const category = categories.find(([key]) => key === search.get('category'))?.[0] ?? ''
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [selected, setSelected] = useState<Project | null>(null)
  const projects = category
    ? data.projects.filter(project => project.categories.some(value => value === category))
    : data.projects

  return (
    <>
      <div className="catalog-toolbar">
        <nav className="filter-tabs" aria-label="Project categories">
          {[['', 'All'], ...categories].map(([key, label]) => (
            <Link
              key={label}
              href={key ? `${path}?category=${key}` : path}
              aria-current={category === key ? 'page' : undefined}
              scroll={false}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="view-toggle" aria-label="Catalog view">
          <button className="icon-button" type="button" aria-pressed={view === 'grid'} aria-label="Grid view" onClick={() => setView('grid')}>
            <LayoutGrid size={16} />
          </button>
          <button className="icon-button" type="button" aria-pressed={view === 'list'} aria-label="List view" onClick={() => setView('list')}>
            <List size={17} />
          </button>
        </div>
      </div>

      <div className={`project-grid ${view === 'list' ? 'is-list' : ''}`}>
        {projects.map(project => (
          <ProjectCard key={project.slug} project={project} onInspect={setSelected} />
        ))}
      </div>

      {selected && <ProjectDeepDiveDrawer project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
