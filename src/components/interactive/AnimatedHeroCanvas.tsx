'use client'

import { useState, type PointerEvent } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { Activity, ArrowUpRight, Database, ShieldCheck, Sparkles, Trophy, Zap } from 'lucide-react'

const SIGNAL_TILES = [
  {
    id: 'databricks',
    value: '50 Databricks',
    label: 'Accredible verified · Lakebase & Genie',
    accent: 'flame',
    href: '/databricks',
    Icon: Database,
    pulse: 'Lakehouse Sync · Active',
  },
  {
    id: 'claude',
    value: '18 Claude / MCP',
    label: 'API, Evals & Advanced MCP verified',
    accent: 'indigo',
    href: '/databricks#claude-vault',
    Icon: Sparkles,
    pulse: 'MCP Tool Bus · Online',
  },
  {
    id: 'partners',
    value: '1,966 Partners',
    label: '5-Agent LangGraph research pipeline',
    accent: 'blue',
    href: '/projects/databricks-partner-research',
    Icon: Zap,
    pulse: '37 Automated Tests · Pass',
  },
  {
    id: 'records',
    value: '253K+ Records',
    label: 'Go workers · IBM MQ 9.4 self-healer',
    accent: 'mint',
    href: '/projects/mq-agent-self-healer',
    Icon: Activity,
    pulse: '253,973 Tested · Healthy',
  },
] as const

export function AnimatedHeroCanvas() {
  const reduced = useReducedMotion()
  const [spot, setSpot] = useState({ x: 50, y: 45 })
  const [activeId, setActiveId] = useState<string>('databricks')

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setSpot({ x, y })
  }

  return (
    <div
      className="signal-canvas"
      onPointerMove={onPointerMove}
      aria-label="Interactive engineering highlights canvas"
      style={{ ['--sx' as string]: `${spot.x}%`, ['--sy' as string]: `${spot.y}%` }}
    >
      {/* Ambient GPU glowing orbs (no heavy 3D boxes) */}
      <span className="signal-orb orb-blue" aria-hidden="true" />
      <span className="signal-orb orb-flame" aria-hidden="true" />
      <span className="signal-orb orb-cyan" aria-hidden="true" />
      <span className="signal-spotlight" aria-hidden="true" />

      {/* Subtle SVG pulse circuit linking the tiles */}
      <svg className="signal-lines" viewBox="0 0 400 280" fill="none" aria-hidden="true">
        <path d="M98 76 C175 76, 175 76, 302 76" stroke="currentColor" strokeWidth="1.2" className="signal-line-base" />
        <path d="M98 204 C175 204, 175 204, 302 204" stroke="currentColor" strokeWidth="1.2" className="signal-line-base" />
        <path d="M98 76 C98 140, 302 140, 302 204" stroke="currentColor" strokeWidth="1.2" className="signal-line-base" />
        <path d="M98 76 C175 76, 175 76, 302 76" stroke="#0066ff" strokeWidth="2" strokeDasharray="6 18" className="signal-line-pulse" />
        <path d="M98 76 C98 140, 302 140, 302 204" stroke="#ff3621" strokeWidth="2" strokeDasharray="6 22" className="signal-line-pulse delay-1" />
        <path d="M302 204 C225 204, 175 204, 98 204" stroke="#10b981" strokeWidth="2" strokeDasharray="5 20" className="signal-line-pulse delay-2" />
      </svg>

      {/* Top live header bar */}
      <div className="signal-header">
        <span className="signal-live">
          <span className="signal-live-dot" aria-hidden="true" />
          LIVE SIGNAL · CENTILLION LABS
        </span>
        <span className="signal-meta">2026 – PRESENT</span>
      </div>

      {/* 2x2 Floating Cursor-Reactive Bento Tiles */}
      <div className="signal-grid">
        {SIGNAL_TILES.map(({ id, value, label, accent, href, Icon, pulse }, index) => (
          <motion.div
            key={id}
            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduced ? undefined : { y: -3, scale: 1.015 }}
          >
            <Link
              href={href}
              className={`signal-tile accent-${accent} ${activeId === id ? 'is-focused' : ''}`}
              onMouseEnter={() => setActiveId(id)}
              onFocus={() => setActiveId(id)}
            >
              <div className="signal-tile-top">
                <span className="signal-tile-icon" aria-hidden="true"><Icon size={16} /></span>
                <ArrowUpRight size={14} className="signal-tile-arrow" aria-hidden="true" />
              </div>
              <strong className="signal-tile-value">{value}</strong>
              <span className="signal-tile-label">{label}</span>
              <span className="signal-tile-pulse">{pulse}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Bottom compact achievement strip */}
      <div className="signal-footer">
        <Link href="/cloud" className="signal-pill is-sky">
          <ShieldCheck size={12} /> AWS Cloud Quest
        </Link>
        <Link href="/ctfs" className="signal-pill is-emerald">
          <Trophy size={12} /> 2nd INT-CTF · 140+ LeetCode
        </Link>
      </div>
    </div>
  )
}
