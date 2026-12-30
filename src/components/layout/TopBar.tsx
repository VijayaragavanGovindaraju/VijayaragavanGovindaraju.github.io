'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { FileDown, Layers, Menu, QrCode, Search } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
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
          <span className="brand-icon" aria-hidden="true"><Layers size={16} /></span>
          <PixelAvatar size={26} />
          <span>
            {data.profile.fullName}
            <span className="brand-name"> <span aria-hidden="true">{"//"}</span> Builder Center</span>
          </span>
        </Link>
      </div>

      <button type="button" className="search-button" aria-label="Search or jump to" aria-haspopup="dialog" onClick={onSearch}>
        <Search size={15} />
        <span>Jump to projects, Databricks, skills…</span>
        <kbd>{shortcut}</kbd>
      </button>

      <div className="top-actions">
        <span className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          Centillion Labs
        </span>
        <ThemeToggle />
        {data.profile.resumePath && (
          <a className="button button-small top-resume" href={data.profile.resumePath} download>
            <FileDown size={14} /><span>Resume</span>
          </a>
        )}
        <button type="button" className="button button-small top-qr" onClick={onQr} aria-label="Open Portfolio QR" aria-haspopup="dialog">
          <QrCode size={14} /><span>QR</span>
        </button>
      </div>
    </header>
  )
}
