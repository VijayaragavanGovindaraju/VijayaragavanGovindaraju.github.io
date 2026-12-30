'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Fingerprint,
  GitBranch,
  Link2,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import type { Project } from '@/data/portfolioData'

/* ── 1. ML / Data: Inovalley Predictive Analysis ── */
function MlBenchmarkExperience() {
  const reduced = useReducedMotion()
  const [raceKey, setRaceKey] = useState(0)
  const [split, setSplit] = useState<'29' | '49'>('29')

  const benchmarks = [
    { label: 'Logistic Regression (Baseline)', value: 68.4, note: '0.749 AUC', color: '#64748b' },
    { label: 'Local Benchmark', value: 70.8, note: 'Initial Run', color: '#3b82f6' },
    { label: 'AWS SageMaker', value: 75.0, note: 'Cloud Tuning', color: '#0ea5e9' },
    { label: 'Databricks MLflow', value: 77.0, note: 'Peak Benchmark', color: '#ff3621' },
    { label: 'Selected 29-feat LightGBM (699 held-out)', value: 72.4, note: 'Leakage-Free', color: '#10b981' },
  ]

  const funnel = [
    { label: 'Bid-Line Rows', value: '20,949', pct: 100 },
    { label: 'Reason Rows', value: '10,562', pct: 68 },
    { label: 'Scope Records', value: '19,906', pct: 92 },
    { label: 'Closed Projects', value: '3,491', pct: 46 },
    { label: 'Train / Held-Out Split', value: '2,792 / 699', pct: 34 },
  ]

  const models = [
    'Logistic Regression', 'K-Means', 'Random Forest', 'Extra Trees',
    'CatBoost', 'HistGradientBoosting', 'LightGBM', 'XGBoost', 'Stacking',
  ]

  return (
    <section className="panel exp-panel is-ml" aria-label="Inovalley ML benchmark experience">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><BarChart3 size={13} /> Interactive ML Lab</span>
          <h3>Benchmark Ladder &amp; Feature-Split Inspector</h3>
        </div>
        <button type="button" className="button button-small" onClick={() => setRaceKey(k => k + 1)}>
          <RotateCcw size={13} /> Replay Race
        </button>
      </div>

      {/* Animated Benchmark Bar Race */}
      <div className="exp-bars" key={raceKey}>
        {benchmarks.map((item, idx) => (
          <div className="exp-bar-row" key={item.label}>
            <div className="exp-bar-meta">
              <strong>{item.label}</strong>
              <span>{item.value.toFixed(1)}% · {item.note}</span>
            </div>
            <div className="exp-bar-track">
              <motion.div
                className="exp-bar-fill"
                style={{ background: item.color }}
                initial={reduced ? { width: `${item.value}%` } : { width: '0%' }}
                animate={{ width: `${item.value}%` }}
                transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Feature-Split Toggle + Win-Rate Gap */}
      <div className="exp-split-grid">
        <div className="exp-subcard">
          <div className="exp-toggle-row" role="tablist" aria-label="Feature split mode">
            <button
              type="button"
              role="tab"
              aria-selected={split === '29'}
              className={`exp-pill ${split === '29' ? 'is-active' : ''}`}
              onClick={() => setSplit('29')}
            >
              29-Feature Pre-Bid
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={split === '49'}
              className={`exp-pill ${split === '49' ? 'is-active' : ''}`}
              onClick={() => setSplit('49')}
            >
              49-Feature Explainer
            </button>
          </div>
          {split === '29' ? (
            <div className="exp-split-detail">
              <strong className="exp-ok"><CheckCircle2 size={14} /> Selected Production Model · 72.4% Held-Out</strong>
              <p>Strictly leakage-free pre-bid features only. Evaluates LightGBM hybrid across 699 held-out closed projects with zero post-outcome reason leakage.</p>
            </div>
          ) : (
            <div className="exp-split-detail">
              <strong className="exp-warn"><AlertTriangle size={14} /> Post-Outcome Diagnostic Explainer</strong>
              <p>Includes 20 retrospective loss/reason attributes from the 10,562 reason rows solely to explain drivers—never used for live pre-bid scoring.</p>
            </div>
          )}
        </div>

        <div className="exp-subcard">
          <span className="eyebrow">Count vs Dollar Win-Rate Gap</span>
          <div className="exp-gap-bars">
            <div>
              <div className="exp-bar-meta"><strong>Count Win Rate</strong><span>42.3%</span></div>
              <div className="exp-bar-track"><span className="exp-bar-fill" style={{ width: '42.3%', background: '#0066ff' }} /></div>
            </div>
            <div>
              <div className="exp-bar-meta"><strong>Dollar Win Rate</strong><span>25.8%</span></div>
              <div className="exp-bar-track"><span className="exp-bar-fill" style={{ width: '25.8%', background: '#ff3621' }} /></div>
            </div>
          </div>
          <p className="exp-caption">16.5 pt spread reveals higher loss rate on large-value bids.</p>
        </div>
      </div>

      {/* Dataset Funnel */}
      <div className="exp-funnel">
        {funnel.map(stage => (
          <div key={stage.label} className="exp-funnel-step">
            <span className="exp-funnel-label">{stage.label}</span>
            <div className="exp-funnel-bar" style={{ width: `${stage.pct}%` }}>{stage.value}</div>
          </div>
        ))}
      </div>

      <div className="tags">
        {models.map(m => <span key={m} className="tag">{m}</span>)}
      </div>
    </section>
  )
}

/* ── 2. Autonomous SRE: MQ-Agent-Self-Healer ── */
const SRE_STEPS = [
  {
    key: 'stall',
    title: 'Simulate Stall',
    badge: 'ALERT',
    tone: 'red',
    queueDepth: 4820,
    prom: 'queue_depth > 4000 (FIRING)',
    loki: 'AMQ9508: Channel CHL.PAY.01 STOPPED on IBM MQ 9.4',
    detail: 'Go workers (253,973 records tested) back up as the inbound channel stalls and dead-letter depth rises.',
  },
  {
    key: 'detect',
    title: 'Detect & Reason',
    badge: 'LANGGRAPH',
    tone: 'amber',
    queueDepth: 4820,
    prom: 'incident_correlated (LangSmith trace #9a2f)',
    loki: 'Groq llama-3.3-70b diagnosed: transient channel stall',
    detail: 'LangGraph agent correlates Prometheus metrics + Loki logs and selects an allowlisted MCP remediation tool.',
  },
  {
    key: 'restart',
    title: 'MCP Restart',
    badge: 'MCP TOOL',
    tone: 'blue',
    queueDepth: 1140,
    prom: 'mq_restart_channel("CHL.PAY.01") -> OK',
    loki: 'AMQ8018: Channel CHL.PAY.01 started · draining backlog',
    detail: 'Bounded MCP tool restarts only the stalled channel—no arbitrary shell execution permitted.',
  },
  {
    key: 'verify',
    title: 'Playwright Verify',
    badge: 'RESOLVED',
    tone: 'green',
    queueDepth: 0,
    prom: 'queue_depth = 0 · Grafana status GREEN',
    loki: 'Playwright E2E: synthetic message delivered in 142ms',
    detail: 'Synthetic Playwright E2E test confirms end-to-end delivery and Grafana health before closing the incident.',
  },
] as const

function SreHealerExperience() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const current = SRE_STEPS[step]

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      if (step < SRE_STEPS.length - 1) setStep(s => s + 1)
      else setPlaying(false)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  const startSim = () => {
    setStep(0)
    setPlaying(true)
  }

  return (
    <section className="panel exp-panel is-sre" aria-label="MQ-Agent-Self-Healer simulator">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><Activity size={13} /> Autonomous SRE Simulator</span>
          <h3>IBM MQ 9.4 Closed-Loop Self-Healing Stepper</h3>
        </div>
        <div className="button-row">
          <button type="button" className="button button-primary button-small" onClick={startSim}>
            <Play size={13} /> {playing ? 'Simulating…' : 'Simulate Stall'}
          </button>
          <button type="button" className="button button-small" onClick={() => { setPlaying(false); setStep(0) }}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>

      <div className="exp-stepper">
        {SRE_STEPS.map((item, idx) => (
          <button
            key={item.key}
            type="button"
            className={`exp-step-btn is-${item.tone} ${idx === step ? 'is-active' : ''} ${idx < step ? 'is-done' : ''}`}
            onClick={() => { setPlaying(false); setStep(idx) }}
          >
            <span className="exp-step-num">{idx + 1}</span>
            <strong>{item.title}</strong>
            <small>{item.badge}</small>
          </button>
        ))}
      </div>

      <div className="exp-telemetry-grid">
        <div className="exp-subcard">
          <span className="eyebrow">Prometheus · Queue Depth</span>
          <div className="exp-metric-big">
            <strong className={`tone-${current.tone}`}>{current.queueDepth.toLocaleString()}</strong>
            <span>pending msgs</span>
          </div>
          <code className="exp-log-line">{current.prom}</code>
        </div>
        <div className="exp-subcard">
          <span className="eyebrow">Loki · Structured Log Pulse</span>
          <p className="exp-detail-copy">{current.detail}</p>
          <code className="exp-log-line">{current.loki}</code>
        </div>
      </div>

      <div className="exp-badges-row">
        <span className="tag category-tag">253,973 Go Worker Records</span>
        <span className="tag">IBM MQ 9.4</span>
        <span className="tag">Allowlisted MCP Tools</span>
        <span className="tag">LangSmith Traced</span>
        <span className="tag">Playwright E2E</span>
      </div>
    </section>
  )
}

/* ── 3. Multi-Agent Research: Partner Research & Aristotle Intelligence ── */
const PROVIDERS = [
  { id: 'groq', name: 'Groq', model: 'llama-3.3-70b', latency: '180ms', status: 'Primary Fast Route' },
  { id: 'gemini', name: 'Gemini', model: 'gemini-2.5-flash', latency: '420ms', status: 'Failover Tier 1' },
  { id: 'nim', name: 'NVIDIA NIM', model: 'nim-instruct', latency: '560ms', status: 'Failover Tier 2' },
] as const

const AGENTS = ['Supervisor', 'Identity', 'Leadership', 'Contact', 'Verification'] as const

function AgentFailoverExperience({ project }: { project: Project }) {
  const isPartner = project.slug === 'databricks-partner-research'
  const [providerIdx, setProviderIdx] = useState(0)
  const [agentStep, setAgentStep] = useState(0)
  const [routing, setRouting] = useState(true)

  useEffect(() => {
    if (!routing) return
    const timer = window.setInterval(() => {
      setAgentStep(s => (s + 1) % AGENTS.length)
    }, 1100)
    return () => window.clearInterval(timer)
  }, [routing])

  const triggerFailover = () => setProviderIdx(i => (i + 1) % PROVIDERS.length)

  return (
    <section className="panel exp-panel is-agent" aria-label="Multi-agent failover router">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><GitBranch size={13} /> Multi-Agent Pipeline &amp; Failover Router</span>
          <h3>{isPartner ? '5-Agent Databricks Partner Enrichment (1,966 Profiles)' : 'Aristotle Multi-Agent Reasoning Router'}</h3>
        </div>
        <div className="button-row">
          <button type="button" className="button button-primary button-small" onClick={triggerFailover}>
            <Zap size={13} /> Simulate Failover
          </button>
          <button type="button" className="button button-small" onClick={() => setRouting(r => !r)}>
            {routing ? <><Pause size={13} /> Pause Wave</> : <><Play size={13} /> Run Wave</>}
          </button>
        </div>
      </div>

      {/* Cross-provider LLM failover strip */}
      <div className="exp-provider-row">
        {PROVIDERS.map((p, idx) => {
          const active = idx === providerIdx
          const failed = idx < providerIdx
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setProviderIdx(idx)}
              className={`exp-provider-card ${active ? 'is-active' : ''} ${failed ? 'is-fallback' : ''}`}
            >
              <div className="exp-provider-top">
                <strong>{p.name}</strong>
                <span className="exp-status-chip">{active ? 'ACTIVE' : failed ? '429 SKIP' : 'STANDBY'}</span>
              </div>
              <small>{p.model} · {p.latency}</small>
              <span>{p.status}</span>
            </button>
          )
        })}
      </div>

      {/* 5-agent wave */}
      <div className="exp-agent-wave">
        {AGENTS.map((name, idx) => (
          <div key={name} className={`exp-agent-node ${idx === agentStep ? 'is-current' : idx < agentStep ? 'is-done' : ''}`}>
            <span className="exp-agent-dot" />
            <strong>{name}</strong>
            <small>{idx === agentStep ? 'running' : idx < agentStep ? 'verified' : 'queued'}</small>
          </div>
        ))}
      </div>

      <div className="exp-badges-row">
        {isPartner ? (
          <>
            <span className="tag category-tag">1,966 Partner Profiles</span>
            <span className="tag">37 Automated Tests</span>
            <span className="tag">Tavily Search</span>
            <span className="tag">Exact Quote Checks</span>
            <span className="tag">Domain Anti-Spoofing</span>
            <span className="tag">Async SQLite Checkpoints</span>
          </>
        ) : (
          <>
            <span className="tag category-tag">Multi-Hop Reasoning</span>
            <span className="tag">Evidence Verification</span>
            <span className="tag">RAG + MCP Tools</span>
          </>
        )}
      </div>
    </section>
  )
}

/* ── 4. Governance / Sovereign AI: Sentinel & Chimera_Sovereign_AI ── */
const GATES = [
  {
    id: 'identity',
    title: 'Identity Gate',
    badge: 'AUTH & SCOPE',
    summary: 'Validates cryptographic caller identity, workspace tenancy, and scoped token TTL before any agent turn begins.',
    checks: ['Tenant boundary pinned', 'Scoped MCP token valid', 'No anonymous tool egress'],
  },
  {
    id: 'safety',
    title: 'Safety Gate',
    badge: 'POLICY & REDACT',
    summary: 'Inspects prompts and retrieved RAG chunks for indirect injection, PII leakage, and disallowed payload patterns.',
    checks: ['Prompt-injection score < 0.12', 'PII redaction rules active', 'Quote-grounding enforced'],
  },
  {
    id: 'operational',
    title: 'Operational Gate',
    badge: 'CIRCUIT BREAKER',
    summary: 'Caps retry velocity, restricts tool calls to allowlisted endpoints, and streams live verdicts over Go WebSockets.',
    checks: ['Allowlisted actions only', 'Recurrence circuit breaker armed', 'Go WS audit tick emitted'],
  },
] as const

const WS_EVENTS = [
  '[WS 12ms] identity.verified tenant=local-studio role=agent',
  '[WS 19ms] rag.retrieved chunks=6 source=local-index',
  '[WS 24ms] safety.check injection=0.04 verdict=PASS',
  '[WS 31ms] operational.gate tool=allowlisted retries=0/3',
  '[WS 38ms] audit.signed sha256=9f81c2…e40b committed',
]

function GovernanceGatesExperience({ project }: { project: Project }) {
  const [gateIdx, setGateIdx] = useState(0)
  const [live, setLive] = useState(true)
  const [tick, setTick] = useState(0)
  const gate = GATES[gateIdx]

  useEffect(() => {
    if (!live) return
    const timer = window.setInterval(() => setTick(t => t + 1), 1600)
    return () => window.clearInterval(timer)
  }, [live])

  const visibleEvents = [0, 1, 2].map(offset => WS_EVENTS[(tick + offset) % WS_EVENTS.length])

  return (
    <section className="panel exp-panel is-gov" aria-label="Governance gate switcher">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><ShieldCheck size={13} /> Governance Gate Cockpit</span>
          <h3>{project.title} — Identity → Safety → Operational</h3>
        </div>
        <button type="button" className="button button-small" onClick={() => setLive(l => !l)}>
          {live ? <><Pause size={13} /> Pause WS</> : <><Play size={13} /> Resume WS</>}
        </button>
      </div>

      <div className="exp-stepper three">
        {GATES.map((g, idx) => (
          <button
            key={g.id}
            type="button"
            className={`exp-step-btn is-blue ${idx === gateIdx ? 'is-active' : ''}`}
            onClick={() => setGateIdx(idx)}
          >
            <span className="exp-step-num">{idx + 1}</span>
            <strong>{g.title}</strong>
            <small>{g.badge}</small>
          </button>
        ))}
      </div>

      <div className="exp-telemetry-grid">
        <div className="exp-subcard">
          <span className="eyebrow">Active Stage Policy</span>
          <p className="exp-detail-copy">{gate.summary}</p>
          <ul className="exp-check-list">
            {gate.checks.map(c => <li key={c}><Shield size={12} /> {c}</li>)}
          </ul>
        </div>
        <div className="exp-subcard">
          <span className="eyebrow">Go WebSocket Event Stream {live ? '· LIVE' : '· PAUSED'}</span>
          <div className="exp-ws-feed">
            {visibleEvents.map((ev, i) => (
              <code key={`${ev}-${tick}-${i}`} className="exp-log-line">{ev}</code>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 5. Security / Blockchain: LogChain Audit Integrity ── */
const CHAIN_BLOCKS = [
  { num: 101, node: 'Validator-1', prev: '0000…8f2a', hash: '7c4e…19d0', log: 'auth.ok user=svc-backup' },
  { num: 102, node: 'Validator-2', prev: '7c4e…19d0', hash: '3b91…a4e8', log: 'policy.sync rules=14' },
  { num: 103, node: 'Observer-3', prev: '3b91…a4e8', hash: 'e520…66c3', log: 'audit.anchor sha256=ok' },
]

function BlockchainAuditExperience() {
  const [tampered, setTampered] = useState(false)

  return (
    <section className="panel exp-panel is-sec" aria-label="LogChain block hash verifier">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><Link2 size={13} /> 3-Node Geth Clique PoA Verifier</span>
          <h3>SHA-256 Block-Hash Chain Integrity Check</h3>
        </div>
        <div className="button-row">
          <button
            type="button"
            className={`button button-small ${tampered ? 'button-primary' : ''}`}
            onClick={() => setTampered(t => !t)}
          >
            {tampered ? <><RefreshCw size={13} /> Restore &amp; Re-Verify</> : <><ShieldAlert size={13} /> Tamper Block #102</>}
          </button>
        </div>
      </div>

      <div className="exp-chain-row">
        {CHAIN_BLOCKS.map((block, idx) => {
          const broken = tampered && idx >= 1
          return (
            <div key={block.num} className={`exp-block ${broken ? 'is-broken' : 'is-valid'}`}>
              <div className="exp-provider-top">
                <strong>Block #{block.num}</strong>
                <span className="exp-status-chip">{broken ? 'HASH MISMATCH' : 'VERIFIED'}</span>
              </div>
              <small>{block.node} · Clique PoA</small>
              <code className="exp-log-line">
                {tampered && idx === 1 ? 'log: EDITED_ENTRY (tampered!)' : `log: ${block.log}`}
              </code>
              <code className="exp-log-line">
                prev: {broken && idx === 2 ? 'XXXX…FAIL' : block.prev}
              </code>
              <code className="exp-log-line">
                sha256: {broken && idx === 1 ? 'dead…beef' : block.hash}
              </code>
            </div>
          )
        })}
      </div>

      <p className="exp-caption">
        {tampered
          ? 'Tamper detected immediately: editing Block #102 breaks the SHA-256 commitment anchored in Block #103 across the 3-node private Geth PoA ledger.'
          : 'All 3 private Ethereum PoA nodes agree on committed SHA-256 log hashes with zero drift.'}
      </p>
    </section>
  )
}

/* ── 6. Security / Behavioral: Biometrics Authentication ── */
const NORMAL_CADENCE = [84, 92, 88, 96, 90, 86, 94, 91, 89, 95, 87, 93]
const IMPOSTOR_CADENCE = [86, 152, 61, 178, 74, 166, 58, 184, 69, 149, 192, 64]

function KeystrokeBioExperience() {
  const [samples, setSamples] = useState<number[]>(NORMAL_CADENCE)
  const [mode, setMode] = useState<'normal' | 'impostor' | 'live'>('normal')
  const lastKeyRef = useRef<number | null>(null)

  const avgDiff = samples.reduce((acc, val, i) => (i === 0 ? acc : acc + Math.abs(val - samples[i - 1])), 0) / Math.max(1, samples.length - 1)
  const trust = Math.max(12, Math.min(98, Math.round(100 - avgDiff * 0.85)))
  const tone = trust >= 75 ? 'green' : trust >= 50 ? 'amber' : 'red'

  const sparkPoints = samples
    .map((val, i) => {
      const x = (i / Math.max(1, samples.length - 1)) * 280
      const clamped = Math.max(30, Math.min(210, val))
      const y = 66 - ((clamped - 30) / 180) * 56
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')

  function onType() {
    const now = performance.now()
    if (lastKeyRef.current !== null) {
      const delta = Math.max(35, Math.min(205, Math.round(now - lastKeyRef.current)))
      setMode('live')
      setSamples(prev => [...prev.slice(-11), delta])
    }
    lastKeyRef.current = now
  }

  return (
    <section className="panel exp-panel is-sec" aria-label="Keystroke dynamics visualizer">
      <div className="exp-header">
        <div>
          <span className="eyebrow"><Fingerprint size={13} /> Continuous Keystroke Dynamics</span>
          <h3>Live Typing-Cadence Sparkline &amp; Trust Score</h3>
        </div>
        <div className="button-row">
          <button
            type="button"
            className={`button button-small ${mode === 'normal' ? 'button-primary' : ''}`}
            onClick={() => { setMode('normal'); setSamples(NORMAL_CADENCE); lastKeyRef.current = null }}
          >
            Enrolled User
          </button>
          <button
            type="button"
            className={`button button-small ${mode === 'impostor' ? 'button-primary' : ''}`}
            onClick={() => { setMode('impostor'); setSamples(IMPOSTOR_CADENCE); lastKeyRef.current = null }}
          >
            Impostor Spike
          </button>
        </div>
      </div>

      <div className="exp-telemetry-grid">
        <div className="exp-subcard">
          <span className="eyebrow">Flight-Time Sparkline (ms)</span>
          <svg viewBox="0 0 280 76" className="exp-sparkline" role="img" aria-label="Keystroke timing sparkline">
            <polyline
              fill="none"
              stroke={tone === 'green' ? '#10b981' : tone === 'amber' ? '#f59e0b' : '#e11d48'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={sparkPoints}
            />
          </svg>
          <input
            type="text"
            className="exp-type-box"
            placeholder="Type here to stream your own cadence…"
            onKeyDown={onType}
            aria-label="Test live keystroke cadence"
          />
        </div>
        <div className="exp-subcard">
          <span className="eyebrow">Isolation Forest Trust Score</span>
          <div className="exp-metric-big">
            <strong className={`tone-${tone}`}>{trust}%</strong>
            <span>{trust >= 75 ? 'Verified Session' : trust >= 50 ? 'Drift Warning' : 'Re-Auth Required'}</span>
          </div>
          <div className="exp-bar-track">
            <span
              className="exp-bar-fill"
              style={{
                width: `${trust}%`,
                background: tone === 'green' ? '#10b981' : tone === 'amber' ? '#f59e0b' : '#e11d48',
              }}
            />
          </div>
          <p className="exp-caption">Mean cadence delta: {avgDiff.toFixed(1)} ms ({mode} profile).</p>
        </div>
      </div>
    </section>
  )
}

export function ProjectDomainExperience({ project }: { project: Project }) {
  switch (project.experienceKind) {
    case 'ml-benchmark':
      return <MlBenchmarkExperience />
    case 'sre-healer':
      return <SreHealerExperience />
    case 'agent-failover':
      return <AgentFailoverExperience project={project} />
    case 'governance-gates':
      return <GovernanceGatesExperience project={project} />
    case 'blockchain-audit':
      return <BlockchainAuditExperience />
    case 'keystroke-bio':
      return <KeystrokeBioExperience />
  }
}
