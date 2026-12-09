'use client'

import { Fragment } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { routes } from '@/lib/routes'

export function Breadcrumbs() {
  const path = usePathname().replace(/\/+$/, '') || '/'
  const parent = path.startsWith('/projects/') ? [{ label: 'Projects', path: '/projects' }] : []
  const label = routes.find(route => route.path === path)?.label ?? 'Page unavailable'
  const crumbs = [{ label: 'Builder Center', path: '/' }, ...parent, { label, path }]
  return <nav className="breadcrumbs" aria-label="Breadcrumb">
    <ol>{crumbs.map((crumb, index) => <li key={`${index}-${crumb.path}`}>
      <Fragment>
        {index !== 0 && <ChevronRight size={13} aria-hidden="true" />}
        {index === crumbs.length - 1 ? <span aria-current="page">{crumb.label}</span> : <Link href={crumb.path}>{crumb.label}</Link>}
      </Fragment>
    </li>)}</ol>
  </nav>
}
