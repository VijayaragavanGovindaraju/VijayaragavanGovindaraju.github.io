'use client'

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Box,
  Cable,
  Cloud,
  Database,
  Laptop,
  Layers3,
  Maximize2,
  Radio,
  Shield,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import type { ArchitectureNode, Project } from '@/data/portfolioData'
import { architectureLayout, nodeHeight, nodeWidth } from '@/lib/architectureLayout'

const nodeKinds = {
  client: [Laptop, '#06B6D4'],
  service: [Box, '#10B981'],
  database: [Database, '#F59E0B'],
  api: [Cable, '#0066FF'],
  queue: [Layers3, '#0EA5E9'],
  external: [Cloud, '#FF3621'],
  security: [Shield, '#E11D48'],
  ai: [Sparkles, '#4F46E5'],
  other: [Radio, '#10B981'],
} as const satisfies Record<ArchitectureNode['kind'], readonly [typeof Box, string]>

export function ArchitecturePreview({ project }: { project: Project }) {
  if (!project.architecture.nodes.length) return null
  const graph = architectureLayout(project.architecture)
  return (
    <div className="graph-preview dot-grid">
      <svg
        viewBox={`0 0 ${graph.width} ${graph.height}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${project.title} architecture preview`}
      >
        {graph.edges.map((edge, index) => (
          <path key={index} d={edge.d} fill="none" stroke="#0066FF" strokeWidth="2" opacity="0.55" />
        ))}
        {graph.nodes.map(node => {
          const [Icon, color] = nodeKinds[node.kind]
          return (
            <g key={node.id} transform={`translate(${node.x} ${node.y})`}>
              <rect width={nodeWidth} height={nodeHeight} rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.4" />
              <Icon x={11} y={19} width={16} height={16} color="#64748B" />
              <circle cx={nodeWidth - 11} cy="11" r="4" fill={color} />
              <text x="34" y="32" className="preview-label">{node.label}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export function ArchitectureDiagram({ project }: { project: Project }) {
  return <ArchitectureDiagramInner key={project.slug} project={project} />
}

function ArchitectureDiagramInner({ project }: { project: Project }) {
  const markerId = useId()
  const reduced = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const graph = useMemo(() => architectureLayout(project.architecture), [project.architecture])
  const [selected, setSelected] = useState(graph.nodes[0]?.id)
  const [zoom, setZoom] = useState(1)
  const current = graph.nodes.find(node => node.id === selected) ?? graph.nodes[0]
  const connections = current ? graph.edges.filter(edge => edge.from === current.id || edge.to === current.id) : []

  if (!current) return null

  const zoomOut = () => setZoom(z => Math.max(0.6, Number((z - 0.2).toFixed(2))))
  const zoomIn = () => setZoom(z => Math.min(2, Number((z + 0.2).toFixed(2))))
  const resetFit = () => {
    setZoom(1)
    viewportRef.current?.scrollTo({ left: 0, top: 0, behavior: 'smooth' })
  }

  // Pad viewBox slightly so edges & labels never clip on fit-to-view
  const padX = 16
  const padY = 18
  const vb = `${-padX} ${-padY} ${graph.width + padX * 2} ${graph.height + padY * 2}`

  return (
    <section className="panel graph-panel" aria-label="Compact fit-to-view architecture viewer">
      <div className="panel-title graph-toolbar">
        <span className="eyebrow">
          <Layers3 size={14} /> Fit-to-View Architecture · {graph.nodes.length} Nodes
        </span>
        <div className="zoom-controls" role="group" aria-label="Diagram zoom controls">
          <button type="button" className="zoom-btn" onClick={zoomOut} aria-label="Zoom out" disabled={zoom <= 0.6}>
            <ZoomOut size={13} />
          </button>
          <span className="zoom-readout" aria-live="polite">{Math.round(zoom * 100)}%</span>
          <button type="button" className="zoom-btn" onClick={zoomIn} aria-label="Zoom in" disabled={zoom >= 2}>
            <ZoomIn size={13} />
          </button>
          <button type="button" className="zoom-btn zoom-fit" onClick={resetFit} aria-label="Reset fit">
            <Maximize2 size={12} /> <span>Fit</span>
          </button>
        </div>
      </div>

      <div ref={viewportRef} className="diagram-viewport dot-grid" tabIndex={0} aria-label="Architecture diagram canvas">
        <div
          className="diagram-stage"
          style={{
            width: `${zoom * 100}%`,
            height: zoom === 1 ? '100%' : `${zoom * 100}%`,
            minWidth: '100%',
          }}
        >
          <svg
            viewBox={vb}
            preserveAspectRatio="xMidYMid meet"
            className="diagram-svg"
            role="group"
            aria-label={`${project.title} architecture. Select a node to inspect it.`}
          >
            <defs>
              <marker id={markerId} markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
                <path d="M0 0L8 4 0 8z" fill="#0066FF" />
              </marker>
            </defs>
            {graph.edges.map((edge, index) => (
              <g key={index}>
                <motion.path
                  d={edge.d}
                  fill="none"
                  stroke="#0066FF"
                  strokeWidth="1.6"
                  opacity="0.78"
                  markerEnd={`url(#${markerId})`}
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : index * 0.04 }}
                />
                <path className="edge-dash" d={edge.d} fill="none" stroke="#38BDF8" strokeWidth="2.1" strokeDasharray="3 12" />
                {edge.label && (
                  <text className="edge-label" textAnchor="middle" x={edge.labelX} y={edge.labelY}>
                    {edge.label}
                  </text>
                )}
              </g>
            ))}
            {graph.nodes.map(node => {
              const [Icon, color] = nodeKinds[node.kind]
              const isActive = current.id === node.id
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x} ${node.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={node.label}
                  aria-pressed={isActive}
                  className="graph-node"
                  onClick={() => setSelected(node.id)}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setSelected(node.id)
                    }
                  }}
                >
                  <rect
                    width={nodeWidth}
                    height={nodeHeight}
                    rx="9"
                    fill="var(--surface)"
                    stroke={isActive ? '#0066FF' : 'var(--line-strong)'}
                    strokeWidth={isActive ? '2.2' : '1.2'}
                  />
                  <circle cx="13" cy="12" r="4" fill={color} />
                  <Icon x={11} y={26} width={15} height={15} color={isActive ? '#0066FF' : '#64748B'} />
                  <text x="33" y="38" className="node-label">{node.label}</text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      <div className="inspector" aria-live="polite">
        <div>
          <p className="eyebrow">Selected Node</p>
          <h3>{current.label}</h3>
          <span className="tag category-tag">{current.kind}</span>
        </div>
        <div>
          <p>{current.role}</p>
          {current.tech?.length ? (
            <div className="tags">{current.tech.map(tech => <span key={tech} className="tag">{tech}</span>)}</div>
          ) : null}
          {connections.length > 0 && (
            <ul className="connection-list">
              {connections.map((connection, index) => {
                const incoming = connection.to === current.id
                const other = graph.nodes.find(node => node.id === (incoming ? connection.from : connection.to))
                return <li key={index}>{incoming ? '← From' : '→ To'} {other?.label}{connection.label ? ` · ${connection.label}` : ''}</li>
              })}
            </ul>
          )}
        </div>
      </div>

      {project.architecture.notes && <p className="graph-note">{project.architecture.notes}</p>}
    </section>
  )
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
      setStep(prev => {
        const next = Math.min(edges.length - 1, prev + 1)
        if (next === edges.length - 1) setPlaying(false)
        return next
      })
    }, 1500)
    return () => clearTimeout(timer)
  }, [playing, atEnd, step, edges.length])

  if (!edge) return null
  const from = nodes.find(node => node.id === edge.from)
  const to = nodes.find(node => node.id === edge.to)
  return (
    <section className="panel walkthrough">
      <div className="section-title">
        <h2>Step-by-Step Signal Flow</h2>
        <span className="tag category-tag">{step + 1} / {edges.length}</span>
      </div>
      <div className="flow-step" aria-live="polite">
        <h3>{from?.label} → {to?.label}{edge.label ? ` (${edge.label})` : ''}</h3>
        <p>{from?.role} {to?.role}</p>
      </div>
      <div className="button-row">
        <button
          type="button"
          className="button button-primary button-small"
          disabled={edges.length < 2}
          onClick={() => { if (atEnd) setStep(0); setPlaying(p => !p) }}
        >
          {playing ? 'Pause' : 'Play Flow'}
        </button>
        <button type="button" className="button button-small" disabled={atEnd} onClick={() => { setPlaying(false); setStep(step + 1) }}>
          Next
        </button>
        <button type="button" className="button button-small" onClick={() => { setPlaying(false); setStep(0) }}>
          Reset
        </button>
      </div>
    </section>
  )
}
