'use client'

import { useState, type PointerEvent } from 'react'
import Link from 'next/link'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Cloud, Cpu, Database, ShieldCheck } from 'lucide-react'
import { portfolioData as data, type CapabilityPillar } from '@/data/portfolioData'
import { skillPath } from '@/lib/routes'

const pillarIcons = {
  'data-lakehouse': Database,
  'cloud-infra': Cloud,
  'ai-ml-ops': Cpu,
  'security-quantum': ShieldCheck,
} as const

function TiltPillarCard({ pillar }: { pillar: CapabilityPillar }) {
  const reduced = useReducedMotion()
  const [style, setStyle] = useState<React.CSSProperties>({})
  const Icon = pillarIcons[pillar.id]

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    const rx = (0.5 - py) * 7
    const ry = (px - 0.5) * 9
    setStyle({
      transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`,
      ['--gx' as string]: `${Math.round(px * 100)}%`,
      ['--gy' as string]: `${Math.round(py * 100)}%`,
    })
  }

  function onPointerLeave() {
    setStyle({ transform: 'rotateX(0deg) rotateY(0deg) translateY(0px)' })
  }

  return (
    <article
      className={`pillar-card accent-${pillar.accent}`}
      style={style}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="pillar-top">
        <div>
          <span className="eyebrow">{pillar.eyebrow}</span>
          <h3>{pillar.title}</h3>
        </div>
        <span className="pillar-icon" aria-hidden="true">
          <Icon size={19} />
        </span>
      </div>

      <p className="pillar-desc">{pillar.description}</p>

      <div className="pillar-highlights">
        {pillar.highlights.map(highlight => (
          <span key={highlight} className="pillar-highlight">
            <span className="pillar-highlight-dot" aria-hidden="true" />
            {highlight}
          </span>
        ))}
      </div>

      <div className="tags">
        {pillar.skills.map(skill => (
          <Link key={skill} className="tag tag-link" href={skillPath(skill)}>
            {skill}
          </Link>
        ))}
      </div>
    </article>
  )
}

export function CapabilitiesMatrix({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="stack-matrix" aria-labelledby="stack-matrix-heading">
      {showHeader && (
        <div className="section-header">
          <div>
            <span className="eyebrow">Interactive 3D Stack</span>
            <h2 id="stack-matrix-heading">Capabilities Matrix</h2>
            <p>Four core engineering pillars spanning Lakehouse data governance, cloud infrastructure, autonomous AI operations, and quantum-ready security.</p>
          </div>
          <Link className="text-link" href="/stack">
            Open Full Skill Matrix <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
      <div className="pillar-grid">
        {data.pillars.map(pillar => (
          <TiltPillarCard key={pillar.id} pillar={pillar} />
        ))}
      </div>
    </section>
  )
}
