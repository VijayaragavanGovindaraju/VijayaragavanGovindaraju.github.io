'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  Cloud,
  Database,
  FileText,
  FolderKanban,
  Github,
  LayoutDashboard,
  Linkedin,
  Mail,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { github, linkedin, routeDomain, type DomainKey } from '@/lib/routes'

type GlobalTab = {
  key: DomainKey
  name: string
  meta: string
  href: string
  Icon: LucideIcon
}

const GLOBAL_TABS: GlobalTab[] = [
  { key: 'overview', name: 'Overview', meta: 'Hero & Highlights', href: '/', Icon: LayoutDashboard },
  { key: 'projects', name: 'Projects', meta: '8 Builds', href: '/projects', Icon: FolderKanban },
  { key: 'databricks', name: 'Databricks', meta: '50 Verified', href: '/databricks', Icon: Database },
  { key: 'cloud', name: 'AWS & Cloud', meta: 'Infra & Badges', href: '/cloud', Icon: Cloud },
  { key: 'ctfs', name: 'CTFs & Hackathons', meta: '140+ DSA · Ranks', href: '/ctfs', Icon: Trophy },
  { key: 'connect', name: 'Resume & Connect', meta: 'PDF & Links', href: '/connect', Icon: FileText },
]

export function LeftRail({ onNavigate, scope }: { onNavigate?: () => void; scope: string }) {
  const path = usePathname()
  const activeDomain = routeDomain(path)
  const reduced = useReducedMotion()

  return (
    <LayoutGroup id={`rail-${scope}`}>
      <div className="rail-shell">
        <div className="rail-eyebrow">Workspace</div>
        <nav aria-label="Primary navigation" className="rail-nav">
          <ul>
            {GLOBAL_TABS.map(({ key, name, meta, href, Icon }) => {
              const active = activeDomain === key
              return (
                <li key={key}>
                  <Link
                    href={href}
                    className={`rail-tab is-${key}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={onNavigate}
                  >
                    {active && (
                      <motion.span
                        className={`active-pill is-${key}`}
                        layoutId={reduced ? undefined : 'global-tab-pill'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="rail-tab-icon" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                    <span className="rail-tab-copy">
                      <strong>{name}</strong>
                      <small>{meta}</small>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="rail-footer">
          <div className="rail-profile">
            <strong>{data.profile.fullName}</strong>
            <span>Centillion Labs · 2026</span>
          </div>
          <div className="rail-social-row">
            {github && (
              <a href={github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-button">
                <Github size={15} />
              </a>
            )}
            {linkedin && (
              <a href={linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-button">
                <Linkedin size={15} />
              </a>
            )}
            {data.profile.email && (
              <a href={`mailto:${data.profile.email}`} aria-label="Email" className="icon-button">
                <Mail size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </LayoutGroup>
  )
}
