'use client'

import { useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Cloud, Cpu, Database, Layers, Orbit, ShieldCheck } from 'lucide-react'

type PlaneId = 'quantum' | 'agents' | 'lakehouse' | 'cloud'

type PlaneLayer = {
  id: PlaneId
  tier: string
  title: string
  accent: 'cyan' | 'indigo' | 'flame' | 'blue'
  Icon: typeof Database
  nodes: string[]
  description: string
  telemetry: string
  zStacked: number
  zExploded: number
}

const PLANES: PlaneLayer[] = [
  {
    id: 'quantum',
    tier: 'Plane 04 · Governance & PQC',
    title: 'Quantum & Security',
    accent: 'cyan',
    Icon: ShieldCheck,
    nodes: ['PQC D/A/T/G', 'On-Chain Guardrails', 'Geth PoA'],
    description: 'Post-Quantum Cryptography readiness modeling, deterministic smart-contract spending limits, and immutable audit verification.',
    telemetry: 'Policy Mode: Zero-Trust · Integrity Verified',
    zStacked: 108,
    zExploded: 156,
  },
  {
    id: 'agents',
    tier: 'Plane 03 · Autonomous Ops',
    title: 'AI Agents & MCP',
    accent: 'indigo',
    Icon: Cpu,
    nodes: ['LangGraph', 'MCP Tools', 'LLM Judge', 'RAG'],
    description: 'Multi-agent reasoning graphs, bounded MCP diagnostic tools, LLM-as-a-Judge safety gates, and end-to-end Playwright verification.',
    telemetry: 'Loop Guard: Circuit Breaker Armed',
    zStacked: 36,
    zExploded: 52,
  },
  {
    id: 'lakehouse',
    tier: 'Plane 02 · Data Intelligence',
    title: 'Databricks Lakehouse',
    accent: 'flame',
    Icon: Database,
    nodes: ['Unity Catalog', 'SDP / CDC', 'Lakebase', 'Delta Kernel'],
    description: 'Governed medallion pipelines, Spark Declarative Pipelines, Unity Gateway interoperability, Lakebase OLTP, and predictive ML.',
    telemetry: '50 Accredible Credentials · Governed Catalog',
    zStacked: -36,
    zExploded: -52,
  },
  {
    id: 'cloud',
    tier: 'Plane 01 · Execution Fabric',
    title: 'Cloud & Kubernetes',
    accent: 'blue',
    Icon: Cloud,
    nodes: ['AWS Bedrock', 'k3d / kubectl', 'Terraform', 'Docker'],
    description: 'Declarative cloud infrastructure, multi-container orchestration, Nginx load balancing, and Prometheus / Grafana / Loki telemetry.',
    telemetry: 'Runtime: Healthy · Multi-Region Ready',
    zStacked: -108,
    zExploded: -156,
  },
]

export function SpatialControlPlane() {
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState<PlaneId>('lakehouse')
  const [exploded, setExploded] = useState(false)
  const [autoOrbit, setAutoOrbit] = useState(!reduced)
  const [tilt, setTilt] = useState({ rx: 56, rz: -36 })

  const activePlane = PLANES.find(plane => plane.id === selected) ?? PLANES[2]

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setAutoOrbit(false)
    setTilt({
      rx: Math.round(54 - y * 16),
      rz: Math.round(-36 + x * 24),
    })
  }

  function onPointerLeave() {
    setTilt({ rx: 56, rz: -36 })
  }

  const sceneTransform = autoOrbit && !reduced
    ? undefined
    : `rotateX(${tilt.rx}deg) rotateZ(${tilt.rz}deg)`

  return (
    <div className="control-plane-wrapper" aria-label="Interactive 3D Spatial Control Plane">
      <div className="control-plane-toolbar">
        <span className="control-plane-label">
          <Layers size={13} /> Spatial Control Plane · 4 Tiers
        </span>
        <div className="control-plane-controls">
          <button
            type="button"
            className="cp-toggle"
            aria-pressed={exploded}
            onClick={() => setExploded(prev => !prev)}
          >
            {exploded ? 'Stack Planes' : 'Explode View'}
          </button>
          <button
            type="button"
            className="cp-toggle"
            aria-pressed={autoOrbit && !reduced}
            disabled={Boolean(reduced)}
            onClick={() => setAutoOrbit(prev => !prev)}
          >
            <Orbit size={12} /> Orbit
          </button>
        </div>
      </div>

      <div
        className="control-plane-stage dot-grid"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        <div
          className={`control-plane-scene ${autoOrbit && !reduced ? 'is-auto' : ''}`}
          style={sceneTransform ? { transform: sceneTransform } : undefined}
        >
          {/* Live SVG data-pulse conduits beneath the floating trays */}
          <svg className="plane-conduits" viewBox="0 0 370 300" aria-hidden="true">
            <defs>
              <linearGradient id="cp-pulse-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#0066FF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FF3621" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            <path d="M40 150 H330 M185 20 V280" stroke="url(#cp-pulse-grad)" strokeWidth="1.5" strokeDasharray="4 8" />
            <rect x="28" y="28" width="314" height="244" rx="22" fill="none" stroke="url(#cp-pulse-grad)" strokeWidth="1" opacity="0.45" />
            <circle cx="185" cy="150" r="64" fill="none" stroke="#06B6D4" strokeWidth="1" strokeDasharray="3 6" opacity="0.55" />
          </svg>

          {PLANES.map(plane => {
            const isSelected = plane.id === selected
            const z = (exploded ? plane.zExploded : plane.zStacked) + (isSelected ? 18 : 0)
            const Icon = plane.Icon
            return (
              <button
                key={plane.id}
                type="button"
                className={`plane-tray accent-${plane.accent} ${isSelected ? 'is-selected' : 'is-dimmed'}`}
                style={{ transform: `translateZ(${z}px)` }}
                aria-pressed={isSelected}
                onClick={() => setSelected(plane.id)}
              >
                <div className="tray-header">
                  <div>
                    <span className="tray-tag">
                      <span className="tray-pulse" aria-hidden="true" />
                      {plane.tier}
                    </span>
                    <div className="tray-title">{plane.title}</div>
                  </div>
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div className="tray-nodes">
                  {plane.nodes.map(node => (
                    <span key={node} className="tray-node">{node}</span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="plane-inspector" aria-live="polite">
        <div className="plane-inspector-head">
          <strong>{activePlane.title}</strong>
          <span className="tag category-tag">{activePlane.telemetry}</span>
        </div>
        <p>{activePlane.description}</p>
        <div className="plane-pills" role="group" aria-label="Select control plane tier">
          {PLANES.map(plane => (
            <button
              key={plane.id}
              type="button"
              className="plane-pill"
              aria-pressed={plane.id === selected}
              onClick={() => setSelected(plane.id)}
            >
              {plane.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
