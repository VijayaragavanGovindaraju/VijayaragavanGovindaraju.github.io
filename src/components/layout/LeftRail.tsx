'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Database,
  FileDown,
  FolderKanban,
  Github,
  Layers3,
  LayoutDashboard,
  Linkedin,
  Medal,
  TerminalSquare,
  type LucideIcon,
} from 'lucide-react'
import { DATABRICKS_WALLET, portfolioData as data } from '@/data/portfolioData'
import { github, linkedin, pages, projectPath } from '@/lib/routes'

type RailLink = { name: string; href: string; Icon: LucideIcon; external?: boolean; download?: boolean; nested?: boolean }
type RailGroup = { label: string; items: RailLink[] }
const pagePaths = new Set(pages.map(page => page.path))
const groups: RailGroup[] = [
  { label: 'Overview', items: [{ name: 'Control Plane', href: '/', Icon: LayoutDashboard }] },
  {
    label: 'Build',
    items: [
      { name: 'Projects', href: '/projects', Icon: FolderKanban },
      ...data.projects.filter(project => project.featured).map(project => ({
        name: project.title,
        href: projectPath(project.slug),
        Icon: Code2,
        nested: true,
      })),
      { name: '3D Stack', href: '/stack', Icon: Layers3 },
    ],
  },
  {
    label: 'Credentials',
    items: [
      { name: 'Credential Vault', href: '/credentials', Icon: Medal },
      { name: 'Databricks Wallet', href: DATABRICKS_WALLET.walletUrl, Icon: Database, external: true },
    ],
  },
  {
    label: 'Connect',
    items: [
      { name: 'Connect & CLI', href: '/connect', Icon: TerminalSquare },
      ...(github ? [{ name: github.label, href: github.url, Icon: Github, external: true }] : []),
      ...(linkedin ? [{ name: linkedin.label, href: linkedin.url, Icon: Linkedin, external: true }] : []),
      ...(data.profile.resumePath ? [{ name: 'Resume PDF', href: data.profile.resumePath, Icon: FileDown, download: true }] : []),
    ],
  },
]

export function LeftRail({ onNavigate, scope }: { onNavigate?: () => void; scope: string }) {
  const path = usePathname().replace(/\/+$/, '') || '/'
  const reduced = useReducedMotion()

  return (
    <LayoutGroup id={scope}>
      <nav aria-label="Portfolio navigation" className="rail-nav">
        {groups.map(group => {
          const items = group.items.filter(item => item.external || item.download || item.nested || pagePaths.has(item.href))
          if (!items.length) return null
          return (
            <details open key={group.label} className="rail-group">
              <summary><span>{group.label}</span><ChevronDown size={13} /></summary>
              <ul>
                {items.map(({ name, href, Icon, external, download, nested }) => {
                  const active = path === href
                  const className = `rail-link ${nested ? 'rail-link-nested' : ''}`
                  const content = (
                    <>
                      {active && (
                        <motion.span
                          className="active-pill"
                          layoutId={reduced ? undefined : 'active-route'}
                          transition={{ type: 'spring', stiffness: 390, damping: 35 }}
                        />
                      )}
                      <Icon size={nested ? 12 : 15} aria-hidden="true" />
                      <span>{name}</span>
                      {external && <ArrowUpRight className="rail-external" size={12} />}
                    </>
                  )
                  return (
                    <li key={href}>
                      {external || download ? (
                        <a
                          className={className}
                          href={href}
                          download={download || undefined}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                        >
                          {content}
                        </a>
                      ) : (
                        <Link className={className} href={href} aria-current={active ? 'page' : undefined} onClick={onNavigate}>
                          {content}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </details>
          )
        })}
      </nav>
    </LayoutGroup>
  )
}
