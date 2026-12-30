'use client'

import { useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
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
  const reduced = useReducedMotion()
  const category = categories.find(([key]) => key === search.get('category'))?.[0] ?? ''
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [selected, setSelected] = useState<Project | null>(null)
  const projects = category
    ? data.projects.filter(project => project.categories.some(value => value === category))
    : data.projects

  return (
    <>
      <div className="catalog-toolbar">
        <LayoutGroup id="project-filter-tabs">
          <nav className="filter-tabs" aria-label="Project categories">
            {[['', `All (${data.projects.length})`], ...categories].map(([key, label]) => {
              const active = category === key
              return (
                <Link
                  key={label}
                  href={key ? `${path}?category=${key}` : path}
                  aria-current={active ? 'page' : undefined}
                  scroll={false}
                  className="filter-tab-link"
                >
                  {active && (
                    <motion.span
                      layoutId={reduced ? undefined : 'project-cat-pill'}
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
                </Link>
              )
            })}
          </nav>
        </LayoutGroup>
        <div className="view-toggle" aria-label="Catalog view">
          <button className="icon-button" type="button" aria-pressed={view === 'grid'} aria-label="Grid view" onClick={() => setView('grid')}>
            <LayoutGrid size={16} />
          </button>
          <button className="icon-button" type="button" aria-pressed={view === 'list'} aria-label="List view" onClick={() => setView('list')}>
            <List size={17} />
          </button>
        </div>
      </div>

      <motion.div
        layout={!reduced}
        className={`project-grid ${view === 'list' ? 'is-list' : ''}`}
      >
        {projects.map((project, idx) => (
          <motion.div
            key={project.slug}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : idx * 0.04 }}
          >
            <ProjectCard project={project} onInspect={setSelected} />
          </motion.div>
        ))}
      </motion.div>

      {selected && <ProjectDeepDiveDrawer project={selected} onClose={() => setSelected(null)} />}
    </>
  )
}
