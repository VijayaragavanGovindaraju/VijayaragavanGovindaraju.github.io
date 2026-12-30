'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { Github, Layers, Menu, QrCode, Search } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { github } from '@/lib/routes'
import { PixelAvatar } from '@/components/interactive/PixelAvatar'
import { ThemeToggle } from '@/components/interactive/ThemeToggle'

const subscribe = () => () => {}
const platformShortcut = () => (/Mac|iPhone|iPad/i.test(navigator.platform) ? '⌘ K' : 'Ctrl K')

export function TopBar({ onMenu, onSearch, onQr }: { onMenu: () => void; onSearch: () => void; onQr: () => void }) {
  const shortcut = useSyncExternalStore(subscribe, platformShortcut, () => 'Ctrl K')

  return (
    <header className="top-bar">
      <div className="top-identity">
        <button type="button" className="icon-button menu-button" aria-label="Open navigation" aria-haspopup="dialog" onClick={onMenu}>
          <Menu size={19} />
        </button>
        <Link href="/" className="brand-link">
          <span className="brand-icon" aria-hidden="true"><Layers size={17} /></span>
          <PixelAvatar size={26} />
          <span>
            Builder Center
            <span className="brand-name"> <span aria-hidden="true">{"//"}</span> {data.profile.fullName}</span>
          </span>
        </Link>
      </div>

      <button type="button" className="search-button" aria-label="Search or jump to" aria-haspopup="dialog" onClick={onSearch}>
        <Search size={15} />
        <span>Search stack, projects, badges…</span>
        <kbd>{shortcut}</kbd>
      </button>

      <div className="top-actions">
        {data.profile.availability && (
          <span className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {data.profile.availability}
          </span>
        )}
        <ThemeToggle />
        {github && (
          <a className="icon-button top-github" aria-label="GitHub profile" href={github.url} target="_blank" rel="noopener noreferrer">
            <Github size={17} />
          </a>
        )}
        {data.profile.portfolioUrl && (
          <button type="button" className="button button-small top-qr" onClick={onQr} aria-label="Open Builder QR" aria-haspopup="dialog">
            <QrCode size={15} /><span>QR</span>
          </button>
        )}
      </div>
    </header>
  )
}
