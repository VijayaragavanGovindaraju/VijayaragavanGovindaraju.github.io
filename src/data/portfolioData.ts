import {
  credentials,
  DATABRICKS_WALLET,
  CREDENTIAL_COUNTS,
  type Credential,
  type CredentialCategory,
  type CredentialVaultTab,
  type ImageAsset,
} from './credentials.ts'

export { credentials, DATABRICKS_WALLET, CREDENTIAL_COUNTS }
export type { Credential, CredentialCategory, CredentialVaultTab, ImageAsset }

export type SocialLink = { label: string; url: string; icon: 'github' | 'linkedin' | 'email' | 'web' | 'x' | 'other' }
export type ArchitectureNode = {
  id: string
  label: string
  kind: 'client' | 'service' | 'database' | 'api' | 'queue' | 'external' | 'security' | 'ai' | 'other'
  role: string
  tech?: string[]
}
export type ArchitectureEdge = { from: string; to: string; label?: string }
export type ProjectCategory = 'ai-agents' | 'cloud-devops' | 'security-quantum' | 'data-ml'
export type ProjectVisibility =
  | 'public'
  | 'architecture-highlight'
  | 'active-build'
  | 'private-architecture'
  | 'research-highlight'
  | 'sanitized-case-study'

export type Project = {
  slug: string
  title: string
  subtitle?: string
  summary: string
  problem: string
  solution: string
  visibility: ProjectVisibility
  /** Public GitHub URL ONLY. Never set for private or client-adjacent entries. */
  repoUrl?: string
  demoUrl?: string
  categories: ProjectCategory[]
  techStack: string[]
  features: string[]
  decisions: { title: string; detail: string }[]
  metrics: { label: string; value: string }[]
  architecture: { nodes: ArchitectureNode[]; edges: ArchitectureEdge[]; notes?: string }
  screenshot?: ImageAsset
  featured: boolean
}

export type SkillCategory = 'data-lakehouse' | 'cloud-infra' | 'ai-ml-ops' | 'security-quantum'
export type Skill = { name: string; category: SkillCategory; projectSlugs: string[] }
export type CapabilityPillar = {
  id: SkillCategory
  title: string
  eyebrow: string
  accent: 'blue' | 'cyan' | 'indigo' | 'flame'
  description: string
  highlights: string[]
  skills: string[]
}
export type Education = { institution: string; degree: string; period: string; details?: string }
export type Experience = { role: string; organization: string; period: string; points: string[] }
export type Faq = { question: string; answer: string }
export type PortfolioData = {
  profile: {
    fullName: string
    headline: string
    roleLine: string
    bio: string
    location?: string
    email?: string
    availability?: string
    avatar?: ImageAsset
    resumePath?: string
    portfolioUrl: string
  }
  socials: SocialLink[]
  projects: Project[]
  pillars: CapabilityPillar[]
  skills: Skill[]
  credentials: Credential[]
  education: Education[]
  experience: Experience[]
  faqs: Faq[]
}

const github = 'https://github.com/vijay-1806'

const projects: Project[] = [
  {
    slug: 'mq-agent-self-healer',
    title: 'MQ-Agent-Self-Healer',
    subtitle: 'Autonomous SRE & Telemetry Remediation Stack',
    summary: 'Autonomous SRE stack for IBM MQ 9.4 that detects incidents, reasons over live telemetry, and verifies recovery end-to-end.',
    problem: 'Queue backlogs, stalled channels, and poison-message spikes interrupt critical enterprise messaging flows and require slow manual triage across logs and metrics.',
    solution: 'A Go 1.22 + LangGraph agentic control loop watches Prometheus, Loki, and Grafana signals, reasons over failure modes with Groq (llama-3.3-70b-versatile), executes bounded remediation, and verifies recovery via Playwright E2E checks.',
    visibility: 'public',
    repoUrl: `${github}/MQ-Agent-Self-Healer`,
    categories: ['ai-agents', 'cloud-devops'],
    techStack: ['Go 1.22', 'IBM MQ 9.4', 'Docker Compose', 'Prometheus', 'Loki', 'Grafana', 'LangGraph', 'Groq', 'LangSmith', 'Playwright E2E', 'Model Context Protocol (MCP)'],
    features: [
      'Real-time queue depth, channel state, and dead-letter telemetry ingestion across Prometheus and Loki.',
      'Structured LangGraph incident reasoning with Groq (llama-3.3-70b-versatile) and full trace observability in LangSmith.',
      'Automated end-to-end recovery validation with Playwright E2E and Grafana dashboard state confirmation.',
    ],
    decisions: [
      { title: 'Bounded MCP Remediation', detail: 'Exposes narrowly scoped diagnostic and restart actions rather than unrestricted shell access.' },
      { title: 'End-to-End Verification', detail: 'Pairs remediation execution with synthetic Playwright E2E assertions to prove service restoration.' },
    ],
    metrics: [
      { label: 'Core Runtime', value: 'Go 1.22' },
      { label: 'Target Broker', value: 'MQ 9.4' },
      { label: 'Trace Stack', value: 'LangSmith' },
    ],
    architecture: {
      nodes: [
        { id: 'mq', label: 'IBM MQ 9.4', kind: 'queue', role: 'Emits queue depth, channel status, and DLQ telemetry signals.', tech: ['IBM MQ 9.4', 'Docker Compose'] },
        { id: 'obs', label: 'Telemetry Stack', kind: 'service', role: 'Collects metrics, logs, and dashboards via Prometheus, Loki, and Grafana.', tech: ['Prometheus', 'Loki', 'Grafana'] },
        { id: 'agent', label: 'LangGraph + Groq', kind: 'ai', role: 'Reasons over incident context using llama-3.3-70b-versatile and traces steps in LangSmith.', tech: ['LangGraph', 'Groq', 'LangSmith'] },
        { id: 'heal', label: 'Go 1.22 Healer', kind: 'api', role: 'Executes scoped recovery actions through MCP tool boundaries.', tech: ['Go 1.22', 'Model Context Protocol (MCP)'] },
        { id: 'e2e', label: 'Playwright E2E', kind: 'security', role: 'Validates message flow and UI recovery end-to-end.', tech: ['Playwright E2E'] },
      ],
      edges: [
        { from: 'mq', to: 'obs', label: 'Metrics / Logs' },
        { from: 'obs', to: 'agent', label: 'Incident' },
        { from: 'agent', to: 'heal', label: 'Action Plan' },
        { from: 'heal', to: 'mq', label: 'Recover' },
        { from: 'mq', to: 'e2e', label: 'Verify' },
      ],
    },
    featured: true,
  },
  {
    slug: 'self-healing-banking-ops',
    title: 'self-healing-banking-ops',
    subtitle: 'Multi-Tenant Payment & Settlement Operations',
    summary: 'Multi-tenant payment gateway, MQ, and settlement monitoring platform protected by an LLM-as-a-Judge safety guardrail and recurrence circuit breaker.',
    problem: 'Unchecked autonomous remediation in payment and settlement environments risks cascading retries, cross-tenant side effects, or unsafe recovery actions.',
    solution: 'Combines multi-tenant telemetry correlation across gateways, message queues, and settlement jobs with an independent LLM-as-a-Judge safety gate and deterministic recurrence circuit breaker before executing fixes.',
    visibility: 'public',
    repoUrl: `${github}/self-healing-banking-ops`,
    categories: ['ai-agents', 'security-quantum', 'cloud-devops'],
    techStack: ['LangGraph', 'Groq', 'Prometheus', 'Grafana', 'Loki', 'Docker Compose', 'LLM-as-a-Judge'],
    features: [
      'Tenant-isolated incident detection across payment gateway, MQ broker, and settlement workflows.',
      'LLM-as-a-Judge guardrail scoring proposed remediation steps against policy before execution.',
      'Recurrence circuit breaker halting repeated auto-remediation loops and escalating safely to humans.',
    ],
    decisions: [
      { title: 'Dual-Layer Safety Gate', detail: 'Pairs probabilistic LLM-as-a-Judge policy scoring with a deterministic circuit breaker.' },
      { title: 'Tenant Blast-Radius Isolation', detail: 'Scopes incident context, action queues, and telemetry alerts strictly per tenant boundary.' },
    ],
    metrics: [
      { label: 'Guardrail', value: 'LLM Judge' },
      { label: 'Loop Safety', value: 'Circuit Breaker' },
      { label: 'Topology', value: 'Multi-Tenant' },
    ],
    architecture: {
      nodes: [
        { id: 'gw', label: 'Payment Gateway', kind: 'external', role: 'Processes multi-tenant payment ingress and emits failure codes.' },
        { id: 'mq', label: 'MQ & Settlement', kind: 'queue', role: 'Tracks async clearing queues and settlement batch states.' },
        { id: 'agent', label: 'Ops Agent', kind: 'ai', role: 'Synthesizes root cause and proposes bounded remediation.', tech: ['LangGraph', 'Groq'] },
        { id: 'judge', label: 'LLM-as-a-Judge', kind: 'security', role: 'Audits risk, policy compliance, and tenant scope before action.', tech: ['LLM-as-a-Judge'] },
        { id: 'cb', label: 'Circuit Breaker', kind: 'service', role: 'Enforces recurrence thresholds to prevent retry storms.' },
      ],
      edges: [
        { from: 'gw', to: 'mq', label: 'Events' },
        { from: 'mq', to: 'agent', label: 'Anomaly' },
        { from: 'agent', to: 'judge', label: 'Proposal' },
        { from: 'judge', to: 'cb', label: 'Approved' },
        { from: 'cb', to: 'mq', label: 'Guarded Fix' },
      ],
    },
    featured: true,
  },
  {
    slug: 'hostvault',
    title: 'HostVault',
    subtitle: 'Self-Hosted Private Cloud Storage Platform',
    summary: 'High-availability private cloud storage architecture with Nginx load balancing, PostgreSQL Primary-Standby replication, and MinIO object storage.',
    problem: 'Teams requiring sovereign file storage need predictable failover, horizontal request routing, and separation between metadata transactions and binary blobs.',
    solution: 'Architected on Flask and Waitress behind an Nginx load balancer, backed by PostgreSQL Primary-Standby streaming replication for metadata consistency and MinIO for S3-compatible object storage. Documented in an IRJMETS research paper (April 2026).',
    visibility: 'research-highlight',
    categories: ['cloud-devops', 'data-ml'],
    techStack: ['Flask', 'Waitress', 'Nginx', 'PostgreSQL', 'MinIO', 'Linux'],
    features: [
      'Nginx reverse proxy and load balancing across production Waitress WSGI workers.',
      'PostgreSQL Primary-Standby streaming replication protecting file metadata and auth state.',
      'Decoupled MinIO S3-compatible object storage tier for durable binary artifact handling.',
    ],
    decisions: [
      { title: 'Metadata / Object Separation', detail: 'Keeps transactional indexes in PostgreSQL while streaming large payloads directly to MinIO.' },
      { title: 'Research Publication', detail: 'System architecture and failover design published in IRJMETS (April 2026).' },
    ],
    metrics: [
      { label: 'Published', value: 'Apr 2026' },
      { label: 'Journal', value: 'IRJMETS' },
      { label: 'Replication', value: 'Primary-Standby' },
    ],
    architecture: {
      nodes: [
        { id: 'nginx', label: 'Nginx LB', kind: 'service', role: 'Terminates traffic and load-balances across app workers.', tech: ['Nginx'] },
        { id: 'app', label: 'Flask + Waitress', kind: 'api', role: 'Serves upload, download, and access control APIs.', tech: ['Flask', 'Waitress'] },
        { id: 'pg', label: 'PostgreSQL HA', kind: 'database', role: 'Primary-Standby streaming replication for metadata.', tech: ['PostgreSQL'] },
        { id: 'minio', label: 'MinIO Store', kind: 'database', role: 'S3-compatible object storage for encrypted file payloads.', tech: ['MinIO'] },
      ],
      edges: [
        { from: 'nginx', to: 'app', label: 'HTTP' },
        { from: 'app', to: 'pg', label: 'Metadata' },
        { from: 'app', to: 'minio', label: 'Objects' },
      ],
      notes: 'Architecture highlight — documented in an IRJMETS research paper (April 2026).',
    },
    featured: true,
  },
  {
    slug: 'logchain-audit-integrity',
    title: 'LogChain-Audit-Integrity',
    subtitle: 'Immutable Blockchain Audit Log Verification',
    summary: '3-node private Ethereum Proof-of-Authority (Geth) network for immutable, tamper-evident audit log integrity verification.',
    problem: 'Mutable host logs can be silently altered after a breach, undermining forensic investigations and compliance verification.',
    solution: 'Computes SHA-256 commitments over audit logs via a file watcher and anchors them onto a 3-node private Clique PoA Ethereum (Geth) network using a Solidity smart contract for cryptographic tamper detection.',
    visibility: 'architecture-highlight',
    repoUrl: `${github}/LogChain-Audit-Integrity`,
    categories: ['security-quantum', 'cloud-devops'],
    techStack: ['Geth', 'Solidity', 'Web3.py', 'SHA-256', 'Flask', 'Docker Compose'],
    features: [
      '3-node private Ethereum Proof-of-Authority consensus network via Geth.',
      'Automated SHA-256 hash anchoring and real-time log drift verification.',
      'Containerized watcher, API, validator, and observer topology.',
    ],
    decisions: [
      { title: 'Clique PoA Consensus', detail: 'Provides deterministic block finality and low operational overhead for private enterprise audit trails.' },
    ],
    metrics: [
      { label: 'Network', value: '3-Node PoA' },
      { label: 'Commitment', value: 'SHA-256' },
      { label: 'Engine', value: 'Geth' },
    ],
    architecture: {
      nodes: [
        { id: 'watcher', label: 'File Watcher', kind: 'service', role: 'Monitors audit log streams and computes SHA-256 digests.', tech: ['SHA-256'] },
        { id: 'api', label: 'Integrity API', kind: 'api', role: 'Signs and submits commitment transactions.', tech: ['Flask', 'Web3.py'] },
        { id: 'contract', label: 'Solidity Contract', kind: 'security', role: 'Stores immutable timestamped log commitments.', tech: ['Solidity'] },
        { id: 'geth', label: '3-Node Geth PoA', kind: 'database', role: 'Maintains replicated private ledger across validator and observer nodes.', tech: ['Geth', 'Docker Compose'] },
      ],
      edges: [
        { from: 'watcher', to: 'api', label: 'SHA-256' },
        { from: 'api', to: 'contract', label: 'Anchor' },
        { from: 'contract', to: 'geth', label: 'PoA Block' },
      ],
    },
    featured: true,
  },
  {
    slug: 'escapement',
    title: 'Escapement',
    subtitle: 'On-Chain Spending Guardrails for AI Wallets',
    summary: 'Blockchain security architecture enforcing deterministic on-chain smart-contract spending policies to protect autonomous AI crypto wallets from prompt-injection drains.',
    problem: 'Autonomous agents holding wallet keys are vulnerable to indirect prompt injection that can instruct unrestricted asset transfers.',
    solution: 'Moves spending authority out of the LLM prompt layer into immutable smart-contract policy modules—enforcing velocity caps, allowlisted destinations, and deterministic approval gates on-chain.',
    visibility: 'active-build',
    categories: ['security-quantum', 'ai-agents'],
    techStack: ['Solidity', 'Web3.py', 'Model Context Protocol (MCP)', 'Smart-Contract Guardrails'],
    features: [
      'Deterministic per-transaction and rolling-window spending caps enforced strictly on-chain.',
      'Destination allowlists preventing prompt-injected exfiltration to arbitrary addresses.',
      'Clean policy separation between untrusted agent reasoning and cryptographic settlement.',
    ],
    decisions: [
      { title: 'Zero-Trust Agent Boundary', detail: 'Assumes the LLM can be compromised and guarantees worst-case loss stays bounded at the contract layer.' },
    ],
    metrics: [
      { label: 'Status', value: 'Active Build' },
      { label: 'Layer', value: 'On-Chain' },
      { label: 'Threat Model', value: 'Prompt Inj.' },
    ],
    architecture: {
      nodes: [
        { id: 'agent', label: 'Autonomous Agent', kind: 'ai', role: 'Proposes transfers; treated as untrusted input.' },
        { id: 'mcp', label: 'Policy Adapter', kind: 'api', role: 'Formats structured transaction payloads without holding root keys.', tech: ['Model Context Protocol (MCP)'] },
        { id: 'contract', label: 'Escapement Vault', kind: 'security', role: 'Enforces deterministic caps, cooldowns, and allowlists.', tech: ['Solidity', 'Smart-Contract Guardrails'] },
        { id: 'chain', label: 'Settlement Chain', kind: 'database', role: 'Finalizes only policy-compliant transfers.', tech: ['Web3.py'] },
      ],
      edges: [
        { from: 'agent', to: 'mcp', label: 'Intent' },
        { from: 'mcp', to: 'contract', label: 'Tx Proposal' },
        { from: 'contract', to: 'chain', label: 'Allowed Tx' },
      ],
      notes: 'Active build — private architecture summary only. No repository link exposed.',
    },
    featured: true,
  },
  {
    slug: 'chemeria-local-ai-studio',
    title: 'Chemeria / Local AI Studio & Multi-Agent Governance',
    subtitle: 'Full-Stack Local AI Platform & 3D Governance Topology',
    summary: 'Full-stack local AI studio architecture with real-time WebSocket telemetry, local RAG, and interactive 3D multi-agent governance stages.',
    problem: 'Running multi-agent workflows locally with transparent observability and governance controls is fragmented across scripts and notebooks.',
    solution: 'Combines a Next.js workspace, Python FastAPI orchestration layer, Go WebSocket telemetry gateway, and local RAG pipelines paired with 3D governance concepts spanning Identity, Safety, and Operational stages.',
    visibility: 'private-architecture',
    categories: ['ai-agents', 'cloud-devops'],
    techStack: ['Next.js', 'FastAPI', 'Go 1.22', 'RAG Pipelines', 'Model Context Protocol (MCP)', 'Docker Compose'],
    features: [
      'Low-latency Go WebSocket gateway streaming real-time multi-agent telemetry to the Next.js studio.',
      'Local RAG indexing pipeline decoupled behind FastAPI orchestration services.',
      'Three-stage governance framework modeling Identity, Safety, and Operational approval gates.',
    ],
    decisions: [
      { title: 'Polyglot Control Plane', detail: 'Uses Go for high-concurrency telemetry streaming and Python FastAPI for AI/RAG orchestration.' },
    ],
    metrics: [
      { label: 'Governance', value: '3 Stages' },
      { label: 'Gateway', value: 'Go WS' },
      { label: 'Scope', value: 'Architecture' },
    ],
    architecture: {
      nodes: [
        { id: 'ui', label: 'Next.js Studio', kind: 'client', role: 'Interactive workspace and 3D governance stage visualization.', tech: ['Next.js'] },
        { id: 'ws', label: 'Go WS Gateway', kind: 'service', role: 'Streams structured telemetry events in real time.', tech: ['Go 1.22'] },
        { id: 'api', label: 'FastAPI Engine', kind: 'api', role: 'Coordinates agents, safety policies, and local retrieval.', tech: ['FastAPI'] },
        { id: 'rag', label: 'Local RAG Store', kind: 'database', role: 'Grounds agent responses over private indexed collections.', tech: ['RAG Pipelines'] },
      ],
      edges: [
        { from: 'ui', to: 'ws', label: 'WebSocket' },
        { from: 'ws', to: 'api', label: 'Events' },
        { from: 'api', to: 'rag', label: 'Retrieve' },
      ],
      notes: 'Private architectural summary only — no private links or confidential identifiers.',
    },
    featured: true,
  },
  {
    slug: 'quantumsafe-pqc-topology',
    title: 'QuantumSafe / PQC Readiness Topology',
    subtitle: 'Post-Quantum Cryptography Migration Blueprint',
    summary: 'Interactive Post-Quantum Cryptography (PQC) ecosystem and readiness visualization exploring Discover, Assess, Transform, and Govern phases.',
    problem: 'Enterprise cryptographic inventories span TLS endpoints, code signing, data stores, and identity tokens—making quantum-safe migration difficult to reason about.',
    solution: 'Models an executive-ready PQC readiness topology spanning four lifecycle stages—Discover, Assess, Transform, and Govern—highlighting cryptographic agility gaps and migration sequencing.',
    visibility: 'research-highlight',
    categories: ['security-quantum'],
    techStack: ['Post-Quantum Cryptography (PQC)', 'Next.js', 'CTF Security'],
    features: [
      'Four-phase lifecycle modeling: Discover, Assess, Transform, and Govern.',
      'Visual dependency mapping for quantum-vulnerable asymmetric primitives.',
      'Executive readiness lens translating cryptographic debt into sequenced action waves.',
    ],
    decisions: [
      { title: 'Phase-Gated Topology', detail: 'Separates inventory discovery from transformation waves so governance remains auditable.' },
    ],
    metrics: [
      { label: 'Phases', value: '4 Stages' },
      { label: 'Focus', value: 'PQC' },
      { label: 'Type', value: 'Research' },
    ],
    architecture: {
      nodes: [
        { id: 'disc', label: 'Discover', kind: 'external', role: 'Inventories certificates, keys, protocols, and libraries.', tech: ['Post-Quantum Cryptography (PQC)'] },
        { id: 'assess', label: 'Assess', kind: 'security', role: 'Scores quantum exposure and harvest-now-decrypt-later risk.' },
        { id: 'trans', label: 'Transform', kind: 'service', role: 'Plans hybrid and PQC algorithm cutovers with crypto agility.' },
        { id: 'gov', label: 'Govern', kind: 'ai', role: 'Tracks continuous policy compliance and rotation posture.' },
      ],
      edges: [
        { from: 'disc', to: 'assess', label: 'Inventory' },
        { from: 'assess', to: 'trans', label: 'Priorities' },
        { from: 'trans', to: 'gov', label: 'Controls' },
      ],
      notes: 'Research highlight — high-level conceptual architecture only. No private link.',
    },
    featured: true,
  },
  {
    slug: 'live-bid-win-loss-analytics',
    title: 'Live Bid Win/Loss Analytics Pipeline',
    subtitle: 'Sanitized Data & Predictive ML Case Study',
    summary: 'End-to-end ML pipeline transforming tens of thousands of historical records into predictive win/loss analytics dashboards.',
    problem: 'Unstructured historical outcome records make pricing calibration, risk screening, and win-probability forecasting slow and inconsistent.',
    solution: 'Built a repeatable feature-engineering, model-training, and dashboard pipeline powered by LightGBM and HistGradientBoosting with strict data sanitization and evaluation discipline.',
    visibility: 'sanitized-case-study',
    categories: ['data-ml', 'ai-agents'],
    techStack: ['LightGBM', 'HistGradientBoosting', 'PySpark', 'SQL', 'Databricks'],
    features: [
      'Scalable ETL cleaning and feature generation over tens of thousands of historical records.',
      'Gradient-boosted ensemble comparison across LightGBM and HistGradientBoosting.',
      'Decision-ready win/loss probability dashboards for stakeholder scenario analysis.',
    ],
    decisions: [
      { title: 'Tabular Gradient Boosting', detail: 'Selected LightGBM and HistGradientBoosting for calibrated accuracy on mixed categorical/numeric features.' },
    ],
    metrics: [
      { label: 'Scale', value: '10k+ Rows' },
      { label: 'Models', value: 'LGBM / HGB' },
      { label: 'Scope', value: 'Sanitized' },
    ],
    architecture: {
      nodes: [
        { id: 'raw', label: 'Historical Data', kind: 'database', role: 'Sanitized tens of thousands of historical outcome records.', tech: ['SQL'] },
        { id: 'etl', label: 'Feature Pipeline', kind: 'service', role: 'Normalizes schemas and generates predictive tabular features.', tech: ['PySpark', 'Databricks'] },
        { id: 'ml', label: 'Boosting Models', kind: 'ai', role: 'Trains and evaluates LightGBM and HistGradientBoosting ensembles.', tech: ['LightGBM', 'HistGradientBoosting'] },
        { id: 'bi', label: 'Win/Loss Dashboard', kind: 'client', role: 'Surfaces calibrated win probability drivers and cohort trends.' },
      ],
      edges: [
        { from: 'raw', to: 'etl', label: 'Ingest' },
        { from: 'etl', to: 'ml', label: 'Features' },
        { from: 'ml', to: 'bi', label: 'Predictions' },
      ],
      notes: 'Sanitized case study — no confidential client names, internal schemas, or private links.',
    },
    featured: true,
  },
  // ── Additional Existing Public GitHub Repositories ──
  {
    slug: 'databricks-partner-researcher',
    title: 'Databricks Partner Researcher',
    subtitle: 'Public 5-Agent Enrichment Pipeline',
    summary: 'LangGraph multi-agent pipeline that discovers, enriches, and verifies 1,966 Databricks partner leadership and contact records.',
    problem: 'Enriching large partner directories requires matching companies to authoritative domains and verifying leadership quotes against spoofing.',
    solution: 'A five-agent state graph orchestrates identity, leadership, and contact research with verbatim quote verification, cross-provider failover, and SQLite checkpoints.',
    visibility: 'public',
    repoUrl: `${github}/databricks-partner-researcher`,
    categories: ['ai-agents', 'data-ml'],
    techStack: ['Databricks', 'LangGraph', 'Groq', 'SQL', 'PySpark'],
    features: [
      'Enriched 1,966 Databricks partner profiles with leadership and domain validation.',
      'Cross-provider LLM failover with persistent SQLite checkpointing.',
      'Backed by 37 automated unit and network validation tests.',
    ],
    decisions: [
      { title: 'Cross-Provider Failover', detail: 'Routes across multiple LLM providers to maintain high pipeline throughput.' },
    ],
    metrics: [
      { label: 'Profiles Enriched', value: '1,966' },
      { label: 'Agents', value: '5' },
      { label: 'Tests', value: '37' },
    ],
    architecture: {
      nodes: [
        { id: 'dir', label: 'Partner Directory', kind: 'external', role: 'Supplies partner organization records for enrichment.', tech: ['Databricks'] },
        { id: 'sup', label: 'Supervisor Graph', kind: 'ai', role: 'Coordinates five specialized LangGraph worker agents.', tech: ['LangGraph'] },
        { id: 'ver', label: 'Quote Verifier', kind: 'security', role: 'Checks domain authenticity and verbatim evidence.' },
        { id: 'ckpt', label: 'Checkpoint DB', kind: 'database', role: 'Persists asynchronous execution state for retries.' },
      ],
      edges: [
        { from: 'dir', to: 'sup' },
        { from: 'sup', to: 'ver', label: 'Evidence' },
        { from: 'sup', to: 'ckpt', label: 'State' },
      ],
    },
    featured: false,
  },
  {
    slug: 'biometrics-authentication',
    title: 'Biometrics-Authentication',
    subtitle: 'Public Keystroke Dynamics Auth Stack',
    summary: 'Continuous authentication for online assessments using per-user keystroke timing anomaly detection.',
    problem: 'Point-in-time logins cannot detect session handoff during high-stakes online assessments.',
    solution: 'Evaluates live keystroke timing against enrolled per-user Isolation Forest baselines inside a containerized React, Node.js, FastAPI, MongoDB, and Nginx stack.',
    visibility: 'public',
    repoUrl: `${github}/Biometrics-Authentication`,
    categories: ['security-quantum', 'cloud-devops'],
    techStack: ['FastAPI', 'Nginx', 'Docker Compose', 'CTF Security'],
    features: [
      'Real-time typing cadence trust scoring with per-user Isolation Forest models.',
      'Multi-container deployment behind Nginx reverse proxy with health checks.',
    ],
    decisions: [
      { title: 'Per-User Anomaly Baselines', detail: 'Trains lightweight per-user scalers and Isolation Forest detectors.' },
    ],
    metrics: [
      { label: 'Stack', value: 'Docker' },
      { label: 'Mode', value: 'Continuous' },
    ],
    architecture: {
      nodes: [
        { id: 'ui', label: 'Web Client', kind: 'client', role: 'Captures assessment keystroke timing events.' },
        { id: 'nginx', label: 'Nginx Proxy', kind: 'service', role: 'Routes frontend and API requests.', tech: ['Nginx'] },
        { id: 'ml', label: 'FastAPI Scorer', kind: 'security', role: 'Computes continuous trust scores.', tech: ['FastAPI'] },
      ],
      edges: [
        { from: 'ui', to: 'nginx' },
        { from: 'nginx', to: 'ml', label: 'Timings' },
      ],
    },
    featured: false,
  },
]

const pillars: CapabilityPillar[] = [
  {
    id: 'data-lakehouse',
    title: 'Data & Lakehouse',
    eyebrow: 'Pillar 01 · Lakehouse',
    accent: 'flame',
    description: 'Governed medallion architectures, streaming CDC pipelines, unified catalogs, and high-throughput analytical + operational storage.',
    highlights: ['Unity Catalog', 'Spark Declarative Pipelines', 'Lakebase & Unity Gateway', 'CDC & Delta Kernel'],
    skills: ['Databricks', 'Spark Declarative Pipelines', 'Unity Catalog', 'Lakebase', 'Unity Gateway', 'CDC', 'Delta Kernel', 'PySpark', 'SQL', 'PostgreSQL', 'MinIO'],
  },
  {
    id: 'cloud-infra',
    title: 'Cloud & Infra',
    eyebrow: 'Pillar 02 · Platform',
    accent: 'blue',
    description: 'Reproducible multi-container topologies, Kubernetes clusters, declarative IaC, reverse proxies, and hardened Linux environments.',
    highlights: ['AWS Bedrock, IAM & S3', 'Kubernetes (k3d / kubectl)', 'Terraform IaC', 'Docker Compose & Nginx'],
    skills: ['AWS (Bedrock / IAM / S3)', 'Docker Compose', 'Kubernetes (k3d, kubectl)', 'Terraform', 'Nginx', 'Linux', 'Flask', 'Waitress', 'Next.js', 'FastAPI', 'Go 1.22'],
  },
  {
    id: 'ai-ml-ops',
    title: 'AI/ML & Autonomous Ops',
    eyebrow: 'Pillar 03 · Agents & SRE',
    accent: 'indigo',
    description: 'Multi-agent LangGraph workflows, MCP tool boundaries, local RAG, tabular ML pipelines, and closed-loop observability.',
    highlights: ['LangGraph & MCP', 'LLM-as-a-Judge Guardrails', 'LightGBM / HGB', 'Prometheus · Grafana · Loki'],
    skills: ['LangGraph', 'Model Context Protocol (MCP)', 'RAG Pipelines', 'LightGBM', 'HistGradientBoosting', 'Groq', 'LangSmith', 'Playwright E2E', 'Prometheus', 'Grafana', 'Loki', 'IBM MQ 9.4', 'LLM-as-a-Judge'],
  },
  {
    id: 'security-quantum',
    title: 'Security & Quantum',
    eyebrow: 'Pillar 04 · Resilience',
    accent: 'cyan',
    description: 'Post-Quantum Cryptography readiness modeling, immutable PoA audit ledgers, on-chain AI wallet guardrails, and offensive CTF fundamentals.',
    highlights: ['PQC Readiness (D/A/T/G)', 'Smart-Contract Guardrails', 'Private Geth PoA', 'Web / Crypto / Cloud CTF'],
    skills: ['Post-Quantum Cryptography (PQC)', 'Smart-Contract Guardrails', 'Geth', 'Solidity', 'Web3.py', 'SHA-256', 'CTF Security'],
  },
]

const skillGroups: Record<SkillCategory, string[]> = {
  'data-lakehouse': pillars[0].skills,
  'cloud-infra': pillars[1].skills,
  'ai-ml-ops': pillars[2].skills,
  'security-quantum': pillars[3].skills,
}

const email = 'vijayaragavan183@gmail.com'

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Vijayaragavan G',
    headline: 'Forward Deployed Engineer | Databricks, Cloud & AI Systems Builder',
    roleLine: 'Databricks · Cloud · AI/ML · Autonomous Systems · Security',
    bio: 'Building governed Databricks Lakehouse architectures, autonomous self-healing SRE agents, cloud-native Kubernetes platforms, and quantum-ready security topologies.',
    location: 'Tiruppur, Tamil Nadu, India',
    email,
    availability: 'Open to High-Impact Builds',
    resumePath: '/assets/resume/vijayaragavan-g-resume.pdf',
    portfolioUrl: github,
  },
  socials: [
    { label: 'GitHub', url: github, icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/vijayaragavan-govindaraju', icon: 'linkedin' },
    { label: 'Databricks Wallet', url: DATABRICKS_WALLET.walletUrl, icon: 'web' },
    { label: 'Email', url: `mailto:${email}`, icon: 'email' },
  ],
  projects,
  pillars,
  skills: (Object.keys(skillGroups) as SkillCategory[]).flatMap(category =>
    skillGroups[category].map(name => ({
      name,
      category,
      projectSlugs: projects.filter(project => project.techStack.includes(name)).map(project => project.slug),
    }))
  ),
  credentials,
  education: [],
  experience: [
    {
      role: 'Forward Deployed Engineer',
      organization: 'Centillion Labs',
      period: '2026 – Present',
      points: [
        'Architected autonomous IBM MQ self-healing SRE workflows combining Go telemetry, LangGraph reasoning, MCP tools, and Playwright E2E recovery checks.',
        'Built governed multi-agent Databricks research and data engineering pipelines with Unity Catalog, Spark Declarative Pipelines, and automated verification.',
        'Delivered containerized cloud platforms spanning AWS, Docker Compose, Kubernetes, Prometheus, Grafana, and Loki observability.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Why are some projects listed without repository links?',
      answer: 'Public repositories link directly to GitHub. Active builds, research highlights, private architectures, and sanitized case studies omit private URLs and confidential identifiers by design.',
    },
    {
      question: 'Where can I verify your 50 Databricks credentials?',
      answer: 'All 50 credentials are publicly verifiable in my Databricks Accredible wallet, linked directly from the Credential Vault and top navigation.',
    },
    {
      question: 'How do you keep autonomous AI agents safe in production?',
      answer: 'By combining narrowly scoped MCP tool contracts, deterministic recurrence circuit breakers, LLM-as-a-Judge policy scoring, and on-chain smart-contract spending limits.',
    },
    {
      question: 'What is inside the QuantumSafe PQC topology?',
      answer: 'A four-phase readiness blueprint—Discover, Assess, Transform, and Govern—mapping cryptographic agility and post-quantum migration waves.',
    },
    {
      question: 'How is this 3D control plane kept fast on mobile?',
      answer: 'It uses hardware-accelerated CSS 3D transforms and crisp vector SVG pulse paths instead of heavy WebGL textures, honoring prefers-reduced-motion with zero layout shift.',
    },
  ],
}
