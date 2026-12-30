'use client'

import { useEffect, useId, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Box, Cable, Cloud, Database, Laptop, Layers3, Radio, Shield, Sparkles } from 'lucide-react'
import type { ArchitectureNode, Project } from '@/data/portfolioData'
import { architectureLayout, nodeHeight, nodeWidth } from '@/lib/architectureLayout'

const nodeKinds = {
  client: [Laptop, '#06B6D4'], service: [Box, '#10B981'], database: [Database, '#F59E0B'],
  api: [Cable, '#0066FF'], queue: [Layers3, '#0EA5E9'], external: [Cloud, '#FF3621'],
  security: [Shield, '#E11D48'], ai: [Sparkles, '#4F46E5'], other: [Radio, '#10B981'],
} as const satisfies Record<ArchitectureNode['kind'], readonly [typeof Box, string]>

export function ArchitecturePreview({ project }: { project: Project }) {
  if (!project.architecture.nodes.length) return null
  const graph = architectureLayout(project.architecture)
  return <div className="graph-preview dot-grid">
    <svg viewBox={`0 0 ${graph.width} ${graph.height}`} role="img" aria-label={`${project.title} architecture preview`}>
      {graph.edges.map((edge, index) => <path key={index} d={edge.d} fill="none" stroke="#0066FF" strokeWidth="2" opacity="0.65" />)}
      {graph.nodes.map(node => {
        const [Icon, color] = nodeKinds[node.kind]
        return <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
          <rect width={nodeWidth} height={nodeHeight} rx="7" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5" />
          <Icon x={12} y={19} width={17} height={17} color="#64748B" />
          <circle cx="143" cy="10" r="4" fill={color} />
          <text x="36" y="33" className="preview-label">{node.label}</text>
        </g>
      })}
    </svg>
  </div>
}

export function ArchitectureDiagram({ project }: { project: Project }) {
  const id = useId()
  const reduced = useReducedMotion()
  const graph = architectureLayout(project.architecture)
  const [selected, setSelected] = useState(graph.nodes[0]?.id)
  const current = graph.nodes.find(node => node.id === selected)
  const connections = graph.edges.filter(edge => edge.from === selected || edge.to === selected)
  if (!current) return null
  return <section className="panel graph-panel">
    <div className="panel-title"><span className="eyebrow"><Layers3 size={15} /> System architecture</span></div>
    <div className="diagram-scroll dot-grid" tabIndex={0} aria-label="Scrollable architecture diagram">
      <svg viewBox={`0 0 ${graph.width} ${graph.height}`} style={{ minWidth: Math.min(graph.width, 760) }}
        role="group" aria-label={`${project.title} architecture. Select a node to inspect it.`}>
        <defs><marker id={id} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto">
          <path d="M0 0L8 4 0 8z" fill="#0066FF" />
        </marker></defs>
        {graph.edges.map((edge, index) => <g key={index}>
          <motion.path d={edge.d} fill="none" stroke="#0066FF" strokeWidth="1.6" markerEnd={`url(#${id})`}
            initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : .42, delay: reduced ? 0 : index * .035 }} />
          <path className="edge-dash" d={edge.d} fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 10" />
          {edge.label && <text className="edge-label" textAnchor="middle" x={edge.labelX} y={edge.labelY}>{edge.label}</text>}
        </g>)}
        {graph.nodes.map(node => {
          const [Icon, color] = nodeKinds[node.kind]
          return <g key={node.id} transform={`translate(${node.x} ${node.y})`} role="button" tabIndex={0}
            aria-label={node.label} aria-pressed={current.id === node.id} className="graph-node"
            onClick={() => setSelected(node.id)} onKeyDown={event => {
              if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(node.id) }
            }}>
            <rect width={nodeWidth} height={nodeHeight} rx="7" fill="var(--surface)" stroke={current.id === node.id ? '#0066FF' : 'var(--line-strong)'} strokeWidth={current.id === node.id ? '2' : '1'} />
            <circle cx="14" cy="12" r="4" fill={color} />
            <Icon x={11} y={27} width={15} height={15} color="#64748B" />
            <text x="34" y="38" className="node-label">{node.label}</text>
          </g>
        })}
      </svg>
    </div>
    <div className="inspector" aria-live="polite">
      <div><p className="eyebrow">Node Inspector</p><h3>{current.label}</h3><span className="tag">{current.kind}</span></div>
      <div><p>{current.role}</p>
        {current.tech?.length ? <div className="tags">{current.tech.map(tech => <span key={tech} className="tag">{tech}</span>)}</div> : null}
        {connections.length > 0 && <ul className="connection-list">{connections.map((connection, index) => {
          const incoming = connection.to === current.id
          const other = graph.nodes.find(node => node.id === (incoming ? connection.from : connection.to))
          return <li key={index}>{incoming ? 'From' : 'To'} {other?.label}{connection.label ? ` · ${connection.label}` : ''}</li>
        })}</ul>}
      </div>
    </div>
    {project.architecture.notes && <p className="graph-note">{project.architecture.notes}</p>}
  </section>
}

export function FlowWalkthrough({ project }: { project: Project }) {
  const { edges, nodes } = project.architecture
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const edge = edges[step]
  const atEnd = step === edges.length - 1

  useEffect(() => {
    if (!playing || atEnd) return
    const timer = setTimeout(() => {
      setStep(step + 1)
      if (step + 1 === edges.length - 1) setPlaying(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [playing, atEnd, step, edges.length])

  if (!edge) return null
  const from = nodes.find(node => node.id === edge.from)
  const to = nodes.find(node => node.id === edge.to)
  return <section className="panel walkthrough">
    <div className="section-title"><h2>Request Flow Walkthrough</h2><span className="tag">{step + 1} / {edges.length}</span></div>
    <div className="flow-step" aria-live="polite">
      <h3>{from?.label} → {to?.label}</h3>
      <p>{from?.role} {to?.role}</p>
    </div>
    <div className="button-row">
      <button type="button" className="button button-primary" disabled={edges.length < 2}
        onClick={() => { if (atEnd) setStep(0); setPlaying(!playing) }}>{playing ? 'Pause' : 'Play'}</button>
      <button type="button" className="button" disabled={atEnd} onClick={() => { setPlaying(false); setStep(step + 1) }}>Next</button>
      <button type="button" className="button" onClick={() => { setPlaying(false); setStep(0) }}>Reset</button>
    </div>
  </section>
}
