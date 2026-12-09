'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Expand } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { qrPath, qrSize } from '@/data/builderQr'
import { PixelAvatar } from './PixelAvatar'

export function QrCode({ size = 100 }: { size?: number }) {
  return <svg className="qr-code" width={size} height={size} viewBox={`0 0 ${qrSize} ${qrSize}`}
    role="img" aria-label={`QR code for ${data.profile.portfolioUrl}`} shapeRendering="crispEdges">
    <rect width={qrSize} height={qrSize} fill="#ffffff" />
    <path d={qrPath} fill="#7c3aed" />
  </svg>
}

export async function copyValue(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }
  const input = document.createElement('textarea')
  const trigger = document.activeElement
  input.value = value
  input.className = 'sr-only'
  const host = document.querySelector('dialog[open]') ?? document.body
  host.append(input)
  input.select()
  try {
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable')
  } finally {
    input.remove()
    if (trigger instanceof HTMLElement) trigger.focus()
  }
}

export function CopyButton({ value, label = 'Copy link' }: { value: string; label?: string }) {
  const [status, setStatus] = useState('')
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])
  async function copy() {
    try {
      await copyValue(value)
      setStatus('Copied ✓')
    } catch {
      setStatus('Copy unavailable')
    }
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setStatus(''), 2000)
  }
  return <button className="button button-small" onClick={copy} type="button">
    {status.startsWith('Copied') ? <Check size={14} /> : <Copy size={14} />}
    <span aria-live="polite">{status || label}</span>
  </button>
}

export function QrBuilderCard({ onExpand }: { onExpand: () => void }) {
  const { profile } = data
  if (!profile.portfolioUrl) return null
  return <section className="panel qr-card">
    <div className="qr-identity">
      <PixelAvatar size={32} />
      <div><h2>{profile.fullName}</h2><p>{profile.headline}</p></div>
    </div>
    <div className="qr-canvas"><QrCode size={108} /></div>
    <div className="qr-details">
      <p className="eyebrow">Scan or Copy Builder URL</p>
      <a href={profile.portfolioUrl} target="_blank" rel="noopener noreferrer">{profile.portfolioUrl.replace(/^https:\/\//, '')}</a>
      <div className="button-row">
        <CopyButton value={profile.portfolioUrl} />
        <button className="button button-small" type="button" onClick={onExpand}><Expand size={14} /> Expand</button>
      </div>
    </div>
  </section>
}
