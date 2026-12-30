'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import { portfolioData as data } from '@/data/portfolioData'
import { github } from '@/lib/routes'
import type { PaletteItem } from '@/lib/search'
import { CommandPalette } from '@/components/interactive/CommandPalette'
import { Modal } from '@/components/interactive/Modal'
import { CopyButton, copyValue, QrCode } from '@/components/interactive/QrBuilderCard'
import { Breadcrumbs } from './Breadcrumbs'
import { LeftRail } from './LeftRail'
import { RightRail } from './RightRail'
import { TopBar } from './TopBar'

type Overlay = 'search' | 'menu' | 'qr'
export const openBuilderQr = () => window.dispatchEvent(new Event('builder-qr'))

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const path = usePathname().replace(/\/+$/, '') || '/'
  const isOverview = path === '/'
  const [overlay, setOverlay] = useState<{ kind: Overlay; path: string } | null>(null)
  const [faq, setFaq] = useState<number | null>(null)
  const [notice, setNotice] = useState('')
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const activeOverlay = overlay?.path === path ? overlay.kind : null
  const open = useCallback((kind: Overlay) => setOverlay({ kind, path }), [path])
  const close = () => setOverlay(null)

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        open('search')
      }
    }
    const onQr = () => open('qr')
    window.addEventListener('keydown', onKey)
    window.addEventListener('builder-qr', onQr)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('builder-qr', onQr)
    }
  }, [open])
  useEffect(() => () => clearTimeout(noticeTimer.current), [])

  function notify(message: string) {
    setNotice(message)
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(''), 2000)
  }

  async function choose(item: PaletteItem) {
    close()
    if ('href' in item) {
      router.push(item.href)
    } else if (item.group === 'FAQs') {
      setFaq(item.index)
      requestAnimationFrame(() => {
        const target = document.getElementById('engineering-faqs')?.querySelectorAll('button')[item.index]
        target?.focus()
      })
    } else if (item.action === 'github' && github) {
      window.open(github.url, '_blank', 'noopener,noreferrer')
    } else if (item.action === 'resume' && data.profile.resumePath) {
      const link = document.createElement('a')
      link.href = data.profile.resumePath
      link.download = ''
      link.click()
    } else {
      const value = item.action === 'email' ? data.profile.email : data.profile.portfolioUrl
      if (value) {
        try { await copyValue(value); notify('Copied ✓') }
        catch { notify('Copy unavailable') }
      }
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <TopBar onSearch={() => open('search')} onMenu={() => open('menu')} onQr={() => open('qr')} />
      <div className={`workspace-frame ${isOverview ? 'is-wide' : ''}`}>
        <div className="desktop-rail"><LeftRail scope="desktop" /></div>
        <div className="workspace-main">
          {!isOverview && <Breadcrumbs />}
          <main id="main-content" tabIndex={-1}>{children}</main>
        </div>
        {!isOverview && <RightRail onQr={() => open('qr')} faq={faq} onFaq={setFaq} />}
      </div>
      <div className={notice ? 'toast' : 'sr-only'} role="status">{notice}</div>
      {activeOverlay === 'search' && <CommandPalette onClose={close} onChoose={choose} />}
      {activeOverlay === 'menu' && (
        <Modal onClose={close} title="Navigation" className="drawer">
          <LeftRail scope="mobile" onNavigate={close} />
        </Modal>
      )}
      {activeOverlay === 'qr' && (
        <Modal onClose={close} title="Builder URL">
          <div className="qr-modal-content">
            <QrCode size={252} />
            <a href={data.profile.portfolioUrl} target="_blank" rel="noopener noreferrer">{data.profile.portfolioUrl}</a>
            <CopyButton value={data.profile.portfolioUrl} />
          </div>
        </Modal>
      )}
    </MotionConfig>
  )
}
