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
export type ProjectCategory = 'ai-agents' | 'data-ml' | 'cloud-devops' | 'security-quantum'
export type ProjectVisibility =
  | 'public'
  | 'architecture-highlight'
  | 'private-architecture'
  | 'sanitized-case-study'

export type ProjectExperienceKind =
  | 'ml-benchmark'
  | 'sre-healer'
  | 'agent-failover'
  | 'governance-gates'
  | 'blockchain-audit'
  | 'keystroke-bio'

export type Project = {
  slug: string
  title: string
  subtitle?: string
  summary: string
  problem: string
  solution: string
  visibility: ProjectVisibility
  experienceKind: ProjectExperienceKind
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
export type Achievement = {
  id: string
  badge: string
  title: string
  organization: string
  date: string
  kind: 'dsa' | 'ctf' | 'hackathon'
  summary: string
  highlight?: boolean
  image?: string
  imageWidth?: number
  imageHeight?: number
}
export type Faq = { question: string; answer: string }
export type PortfolioData = {
  profile: {
    fullName: string
    headline: string
    roleLine: string
    bio: string
    location?: string
    email?: string
    phone?: string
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
  achievements: Achievement[]
  education: Education[]
  experience: Experience[]
  faqs: Faq[]
}

const github = 'https://github.com/vijay-1806'
const linkedin = 'https://linkedin.com/in/vijayaragavan-govindaraju'
const email = 'vijayaragavan183@gmail.com'
const phone = '+91 73958 96236'

const projects: Project[] = [
  {
    slug: 'aristotle-intelligence',
    title: 'Aristotle Intelligence',
    subtitle: 'AI / Multi-Agent Reasoning System',
    summary:
      'Multi-agent reasoning orchestration architecture that decomposes ambiguous analytical questions into verified, multi-provider synthesis steps.',
    problem:
      'Single-pass LLM calls hallucinate citations and stall on multi-hop reasoning tasks when a single provider hits latency spikes or rate limits.',
    solution:
      'Coordinates specialized planner, researcher, verifier, and synthesizer agents with structured cross-provider failover routing, evidence checks, and stateful execution checkpoints.',
    visibility: 'private-architecture',
    experienceKind: 'agent-failover',
    categories: ['ai-agents'],
    techStack: ['LangGraph', 'Groq', 'Gemini', 'NVIDIA NIM', 'Model Context Protocol (MCP)', 'RAG Pipelines'],
    features: [
      'Multi-stage decomposition separating planning, retrieval, verification, and synthesis roles.',
      'Cross-provider LLM failover across Groq, Gemini, and NVIDIA NIM for uninterrupted reasoning.',
      'Evidence-grounded verification pass before final output generation.',
    ],
    decisions: [
      { title: 'Role-Separated Reasoning', detail: 'Isolates planning from verification so the synthesizer cannot rubber-stamp unverified claims.' },
      { title: 'Resilient Provider Routing', detail: 'Fails over transparently across fast and deep models when rate limits or timeouts trigger.' },
    ],
    metrics: [
      { label: 'Pattern', value: 'Multi-Agent' },
      { label: 'Providers', value: '3 Routed' },
      { label: 'Scope', value: 'Architecture' },
    ],
    architecture: {
      nodes: [
        { id: 'input', label: 'Query Router', kind: 'client', role: 'Classifies intent and decomposes complex prompts into sub-tasks.' },
        { id: 'planner', label: 'Planner Agent', kind: 'ai', role: 'Builds a deterministic DAG of reasoning and tool calls.', tech: ['LangGraph'] },
        { id: 'llm', label: 'LLM Failover Bus', kind: 'api', role: 'Routes across Groq, Gemini, and NVIDIA NIM with retry budgets.', tech: ['Groq', 'Gemini', 'NVIDIA NIM'] },
        { id: 'rag', label: 'RAG & MCP Tools', kind: 'database', role: 'Retrieves grounded context via allowlisted MCP contracts.', tech: ['RAG Pipelines', 'Model Context Protocol (MCP)'] },
        { id: 'verify', label: 'Verifier Gate', kind: 'security', role: 'Checks source attribution and logical consistency before response.' },
      ],
      edges: [
        { from: 'input', to: 'planner', label: 'Sub-tasks' },
        { from: 'planner', to: 'llm', label: 'Infer' },
        { from: 'llm', to: 'rag', label: 'Retrieve' },
        { from: 'rag', to: 'verify', label: 'Evidence' },
        { from: 'verify', to: 'planner', label: 'Re-plan' },
      ],
      notes: 'Private architectural summary — no private links or confidential identifiers exposed.',
    },
    featured: true,
  },
  {
    slug: 'inovalley-predictive-analysis',
    title: 'Inovalley Predictive Analysis',
    subtitle: 'Enterprise Bid Win/Loss ML Pipeline',
    summary:
      'End-to-end leakage-free bid win/loss ML pipeline benchmarked from Local (70.8%) to AWS SageMaker (75.0%) to Databricks MLflow (77.0%), selecting a 29-feature LightGBM hybrid (72.4% on 699 held-out).',
    problem:
      'Historical bid outcomes spanned 20,949 bid-line and 10,562 reason rows with a sharp 42.3% count vs 25.8% dollar win-rate gap—making manual pricing and win forecasting noisy and prone to leakage.',
    solution:
      'Curated 19,906 scope records across 3,491 closed projects with a strict 2,792/699 leakage-free split. Benchmarked Logistic Regression, K-Means, Random Forest, Extra Trees, CatBoost, HistGradientBoosting, LightGBM, XGBoost, and Stacking across Local, AWS SageMaker, and Databricks MLflow.',
    visibility: 'sanitized-case-study',
    experienceKind: 'ml-benchmark',
    categories: ['data-ml', 'ai-agents'],
    techStack: ['LightGBM', 'HistGradientBoosting', 'XGBoost', 'CatBoost', 'AWS SageMaker', 'Databricks', 'MLflow', 'PySpark', 'SQL'],
    features: [
      'Dataset funnel: 20,949 bid-line & 10,562 reason rows → 19,906 scope records (3,491 closed projects) → 2,792 / 699 leakage-free split.',
      'Quantified 42.3% bid-count win rate vs 25.8% dollar-weighted win rate gap for revenue calibration.',
      '9-model suite: Logistic Regression (68.4% acc, 0.749 AUC), K-Means, RF, Extra Trees, CatBoost, HistGradientBoosting, LightGBM, XGBoost, and Stacking.',
      'Selected 29-feature pre-bid LightGBM hybrid achieving 72.4% accuracy on the 699 held-out split, versus a 49-feature post-outcome explainer.',
    ],
    decisions: [
      { title: 'Leakage-Free Split Hygiene', detail: 'Separates the 29-feature pre-bid inference contract from the 49-feature post-outcome explainer so no future reason codes leak into scoring.' },
      { title: 'Cross-Platform Benchmark Ladder', detail: 'Promoted experiments systematically: Local (70.8%) → AWS SageMaker (75.0%) → Databricks MLflow (77.0%).' },
    ],
    metrics: [
      { label: 'Scope Records', value: '19,906' },
      { label: 'Closed Projects', value: '3,491' },
      { label: 'Best Benchmark', value: '77.0%' },
      { label: 'Held-Out (699)', value: '72.4%' },
    ],
    architecture: {
      nodes: [
        { id: 'raw', label: 'Bid & Reason Rows', kind: 'database', role: '20,949 bid-line rows + 10,562 reason rows ingested with strict sanitization.', tech: ['SQL'] },
        { id: 'prep', label: 'PySpark Scope ETL', kind: 'service', role: 'Resolves 19,906 scope records across 3,491 closed projects (42.3% count / 25.8% $ gap).', tech: ['PySpark', 'Databricks'] },
        { id: 'split', label: '2,792 / 699 Split', kind: 'security', role: 'Leakage-free split isolating 29 pre-bid features from 49-feature explainer.' },
        { id: 'bench', label: 'MLflow & SageMaker', kind: 'ai', role: 'Benchmarks 9 model families: Local 70.8% → SageMaker 75.0% → Databricks 77.0%.', tech: ['AWS SageMaker', 'MLflow', 'LightGBM', 'XGBoost', 'CatBoost'] },
        { id: 'serve', label: 'LightGBM Hybrid', kind: 'client', role: 'Selected 29-feature model scoring 72.4% on the 699 held-out evaluation set.', tech: ['LightGBM', 'HistGradientBoosting'] },
      ],
      edges: [
        { from: 'raw', to: 'prep', label: 'Clean' },
        { from: 'prep', to: 'split', label: 'Features' },
        { from: 'split', to: 'bench', label: 'Train (2,792)' },
        { from: 'bench', to: 'serve', label: '77.0% Peak' },
      ],
      notes: 'Sanitized case study — metrics reflect documented benchmark runs with zero confidential identifiers exposed.',
    },
    featured: true,
  },
  {
    slug: 'sentinel-ai-governance',
    title: 'Sentinel AI Governance',
    subtitle: 'AI Governance & Multi-Agent Safety Plane',
    summary:
      'Policy-enforced governance plane protecting multi-agent workflows across Identity, Safety, and Operational approval gates with live telemetry.',
    problem:
      'Autonomous enterprise agents need deterministic guardrails to prevent unauthorized tool invocation, data exfiltration, and unsafe action loops.',
    solution:
      'Routes every agent intent through three explicit gates—Identity verification, Safety policy evaluation, and Operational circuit breakers—streaming audit events in real time.',
    visibility: 'private-architecture',
    experienceKind: 'governance-gates',
    categories: ['ai-agents', 'security-quantum'],
    techStack: ['LangGraph', 'Model Context Protocol (MCP)', 'FastAPI', 'Go 1.22', 'Docker Compose'],
    features: [
      'Three-gate policy pipeline: Identity, Safety, and Operational enforcement.',
      'Real-time WebSocket-style audit event telemetry across agent decisions.',
      'Allowlisted tool contracts preventing unrestricted shell or API execution.',
    ],
    decisions: [
      { title: 'Defense-in-Depth Gates', detail: 'Every state transition requires explicit sign-off from deterministic rules before invoking external side effects.' },
    ],
    metrics: [
      { label: 'Policy Gates', value: '3 Stages' },
      { label: 'Telemetry', value: 'Real-Time' },
      { label: 'Scope', value: 'Architecture' },
    ],
    architecture: {
      nodes: [
        { id: 'agent', label: 'Agent Runtime', kind: 'ai', role: 'Generates structured tool intents under scoped tokens.', tech: ['LangGraph'] },
        { id: 'idg', label: 'Identity Gate', kind: 'security', role: 'Validates caller identity, tenant boundary, and token TTL.' },
        { id: 'safeg', label: 'Safety Gate', kind: 'service', role: 'Scores prompt-injection risk and redacts sensitive payloads.', tech: ['FastAPI'] },
        { id: 'opg', label: 'Operational Gate', kind: 'api', role: 'Enforces rate limits, circuit breakers, and MCP allowlists.', tech: ['Model Context Protocol (MCP)'] },
        { id: 'audit', label: 'Live Audit Stream', kind: 'queue', role: 'Streams signed gate verdicts to governance monitors.', tech: ['Go 1.22'] },
      ],
      edges: [
        { from: 'agent', to: 'idg', label: 'Intent' },
        { from: 'idg', to: 'safeg', label: 'Verified' },
        { from: 'safeg', to: 'opg', label: 'Approved' },
        { from: 'opg', to: 'audit', label: 'Events' },
      ],
      notes: 'Private architectural summary only — no private links or confidential identifiers exposed.',
    },
    featured: true,
  },
  {
    slug: 'chimera-sovereign-ai',
    title: 'Chimera_Sovereign_AI',
    subtitle: 'Local Sovereign AI Studio · Next.js + FastAPI + Go WS + RAG',
    summary:
      'Full-stack local sovereign AI studio pairing a Next.js workspace with a FastAPI orchestration engine, Go WebSocket telemetry gateway, and private RAG.',
    problem:
      'Sensitive teams want multi-agent AI workflows with real-time streaming visibility and document grounding without leaking private context to external silos.',
    solution:
      'Decouples UI responsiveness (Next.js), high-concurrency event streaming (Go WebSocket gateway), and AI/RAG orchestration (FastAPI + ChromaDB) inside a local-first Docker Compose stack.',
    visibility: 'private-architecture',
    experienceKind: 'governance-gates',
    categories: ['ai-agents', 'cloud-devops'],
    techStack: ['Next.js', 'FastAPI', 'Go 1.22', 'RAG Pipelines', 'Model Context Protocol (MCP)', 'Docker Compose'],
    features: [
      'Low-latency Go WebSocket gateway streaming structured multi-agent events to the Next.js studio.',
      'Local sovereign RAG pipeline with strict document isolation and zero forced cloud egress.',
      'Identity, Safety, and Operational stage controls integrated directly into the studio cockpit.',
    ],
    decisions: [
      { title: 'Polyglot Control Plane', detail: 'Uses Go for concurrent WebSocket fan-out and Python FastAPI for RAG and model orchestration.' },
    ],
    metrics: [
      { label: 'Frontend', value: 'Next.js' },
      { label: 'Gateway', value: 'Go WS' },
      { label: 'Grounding', value: 'Local RAG' },
    ],
    architecture: {
      nodes: [
        { id: 'ui', label: 'Next.js Studio', kind: 'client', role: 'Local sovereign cockpit with real-time governance views.', tech: ['Next.js'] },
        { id: 'ws', label: 'Go WS Gateway', kind: 'queue', role: 'Multiplexes token and telemetry events over WebSockets.', tech: ['Go 1.22'] },
        { id: 'api', label: 'FastAPI Engine', kind: 'api', role: 'Runs agent graphs, guardrails, and retrieval APIs.', tech: ['FastAPI'] },
        { id: 'rag', label: 'Local RAG Store', kind: 'database', role: 'Indexes private corpora locally for grounded synthesis.', tech: ['RAG Pipelines'] },
      ],
      edges: [
        { from: 'ui', to: 'ws', label: 'WebSocket' },
        { from: 'ws', to: 'api', label: 'Dispatch' },
        { from: 'api', to: 'rag', label: 'Retrieve' },
        { from: 'api', to: 'ws', label: 'Event Tick' },
      ],
      notes: 'Private architectural summary only — no private links or confidential identifiers exposed.',
    },
    featured: true,
  },
  {
    slug: 'mq-agent-self-healer',
    title: 'MQ-Agent-Self-Healer',
    subtitle: 'Autonomous SRE & Telemetry Remediation Stack',
    summary:
      'Autonomous SRE stack for IBM MQ 9.4 with Go workers (253,973 records), Prometheus/Grafana/Loki observability, LangGraph + Groq reasoning, allowlisted MCP tools (LangSmith), and Playwright E2E checks.',
    problem:
      'Queue backlogs, stalled channels, and dead-letter spikes disrupt enterprise messaging flows and force slow manual triage across fragmented logs and metrics.',
    solution:
      'A Go worker pipeline processes 253,973 records through IBM MQ 9.4 while LangGraph + Groq reasons over Prometheus and Loki alerts, invokes allowlisted MCP restart tools traced in LangSmith, and confirms recovery via Playwright E2E.',
    visibility: 'public',
    experienceKind: 'sre-healer',
    repoUrl: `${github}/MQ-Agent-Self-Healer`,
    categories: ['ai-agents', 'cloud-devops'],
    techStack: ['Go 1.22', 'IBM MQ 9.4', 'Docker Compose', 'Prometheus', 'Grafana', 'Loki', 'LangGraph', 'Groq', 'LangSmith', 'Playwright E2E', 'Model Context Protocol (MCP)'],
    features: [
      'High-throughput Go workers stress-tested across 253,973 messaging records on IBM MQ 9.4.',
      'Full observability loop uniting Prometheus metrics, Loki logs, and Grafana dashboards.',
      'Allowlisted MCP remediation tools with LangSmith tracing and Playwright E2E recovery verification.',
    ],
    decisions: [
      { title: 'Allowlisted MCP Boundaries', detail: 'Restricts agent actions to vetted diagnostic and restart tools instead of unrestricted shell commands.' },
      { title: 'Closed-Loop Recovery Proof', detail: 'Requires synthetic Playwright E2E assertions to pass before closing an incident.' },
    ],
    metrics: [
      { label: 'Records Tested', value: '253,973' },
      { label: 'Broker', value: 'IBM MQ 9.4' },
      { label: 'Verification', value: 'Playwright' },
    ],
    architecture: {
      nodes: [
        { id: 'go', label: 'Go Workers', kind: 'service', role: 'Drives high-throughput messaging (253,973 records tested).', tech: ['Go 1.22'] },
        { id: 'mq', label: 'IBM MQ 9.4', kind: 'queue', role: 'Manages queues, channels, and dead-letter signals.', tech: ['IBM MQ 9.4', 'Docker Compose'] },
        { id: 'obs', label: 'Prom / Loki / Graf', kind: 'service', role: 'Correlates queue depth metrics, structured logs, and alerts.', tech: ['Prometheus', 'Loki', 'Grafana'] },
        { id: 'agent', label: 'LangGraph + Groq', kind: 'ai', role: 'Diagnoses stalls and selects allowlisted MCP tools (LangSmith traced).', tech: ['LangGraph', 'Groq', 'LangSmith', 'Model Context Protocol (MCP)'] },
        { id: 'e2e', label: 'Playwright E2E', kind: 'security', role: 'Verifies end-to-end message recovery and dashboard state.', tech: ['Playwright E2E'] },
      ],
      edges: [
        { from: 'go', to: 'mq', label: '253K+ Msgs' },
        { from: 'mq', to: 'obs', label: 'Telemetry' },
        { from: 'obs', to: 'agent', label: 'Stall Alert' },
        { from: 'agent', to: 'mq', label: 'MCP Restart' },
        { from: 'mq', to: 'e2e', label: 'Verify' },
      ],
    },
    featured: true,
  },
  {
    slug: 'databricks-partner-research',
    title: 'Databricks Partner Research System',
    subtitle: '5-Agent LangGraph Enrichment & Verification Pipeline',
    summary:
      '5-agent LangGraph pipeline enriching 1,966 Databricks partner profiles with verified leadership contacts via Groq/Gemini/NVIDIA NIM failover, Tavily search, exact quote checks, and 37 automated tests.',
    problem:
      'Manual enrichment of 1,966 partner records is slow, error-prone, and vulnerable to spoofed domains and hallucinated executive titles.',
    solution:
      'A two-level 5-agent state graph (Supervisor, Identity, Leadership, Contact, Verification) routes across Groq, Gemini, and NVIDIA NIM with Tavily search, exact verbatim quote validation, domain anti-spoofing, and persistent async SQLite checkpoints.',
    visibility: 'public',
    experienceKind: 'agent-failover',
    repoUrl: `${github}/databricks-partner-researcher`,
    categories: ['ai-agents', 'data-ml'],
    techStack: ['Databricks', 'LangGraph', 'Groq', 'Gemini', 'NVIDIA NIM', 'Tavily', 'SQLite', 'PySpark', 'SQL'],
    features: [
      'Enriched 1,966 Databricks partner profiles with verified CEO/CTO leadership contacts.',
      'Cross-provider LLM failover across Groq, Gemini, and NVIDIA NIM paired with Tavily search.',
      'Exact verbatim quote checks, domain anti-spoofing, async SQLite checkpoints, and 37 automated tests.',
    ],
    decisions: [
      { title: 'Anti-Spoofing & Quote Gate', detail: 'Rejects leadership claims unless matched verbatim against the authoritative partner domain.' },
      { title: 'Async SQLite Checkpoints', detail: 'Guarantees resumable retries across 1,966 profiles without re-paying LLM tokens.' },
    ],
    metrics: [
      { label: 'Partners', value: '1,966' },
      { label: 'Agents', value: '5' },
      { label: 'Tests', value: '37' },
    ],
    architecture: {
      nodes: [
        { id: 'sup', label: 'Supervisor Graph', kind: 'ai', role: 'Orchestrates Identity, Leadership, Contact, and Verification agents.', tech: ['LangGraph', 'Databricks'] },
        { id: 'llm', label: 'Groq/Gemini/NIM', kind: 'api', role: 'Cross-provider failover router maintaining continuous throughput.', tech: ['Groq', 'Gemini', 'NVIDIA NIM'] },
        { id: 'web', label: 'Tavily Search', kind: 'external', role: 'Gathers authoritative company pages and executive announcements.', tech: ['Tavily'] },
        { id: 'ver', label: 'Quote Verifier', kind: 'security', role: 'Runs exact quote matching and domain anti-spoofing (37 tests).' },
        { id: 'db', label: 'Async SQLite', kind: 'database', role: 'Persists resumable checkpoints and verified partner records.', tech: ['SQLite'] },
      ],
      edges: [
        { from: 'sup', to: 'llm', label: 'Failover' },
        { from: 'llm', to: 'web', label: 'Query' },
        { from: 'web', to: 'ver', label: 'Source' },
        { from: 'ver', to: 'db', label: 'Checkpoint' },
      ],
    },
    featured: true,
  },
  {
    slug: 'logchain-audit-integrity',
    title: 'LogChain Audit Integrity',
    subtitle: '3-Node Private Ethereum PoA (Geth) Audit Ledger',
    summary:
      'Tamper-evident audit logging anchored to a 3-node private Ethereum Clique Proof-of-Authority (Geth) network with SHA-256 commitments and Solidity smart contracts.',
    problem:
      'Host logs stored solely on mutable disks can be silently edited or deleted after an incident, breaking forensic chain of custody.',
    solution:
      'A file-watching agent hashes live audit logs with SHA-256 and submits commitments via Flask + Web3.py to a Solidity contract on a containerized 3-node private Geth PoA network.',
    visibility: 'architecture-highlight',
    experienceKind: 'blockchain-audit',
    repoUrl: `${github}/LogChain-Audit-Integrity`,
    categories: ['security-quantum', 'cloud-devops'],
    techStack: ['Geth', 'Solidity', 'Web3.py', 'SHA-256', 'Flask', 'Docker Compose'],
    features: [
      '3-node private Clique PoA Ethereum (Geth) network with validator and observer nodes.',
      'Automated SHA-256 log commitment anchoring and tamper detection API.',
      'Containerized Docker Compose stack validated with GitHub Actions CI/CD.',
    ],
    decisions: [
      { title: 'Private Clique PoA', detail: 'Delivers fast, deterministic finality without public gas costs or proof-of-work overhead.' },
    ],
    metrics: [
      { label: 'Consensus', value: '3-Node PoA' },
      { label: 'Digest', value: 'SHA-256' },
      { label: 'Engine', value: 'Geth' },
    ],
    architecture: {
      nodes: [
        { id: 'watch', label: 'File Watcher', kind: 'service', role: 'Monitors host audit logs and computes SHA-256 hashes.', tech: ['SHA-256'] },
        { id: 'api', label: 'Flask + Web3.py', kind: 'api', role: 'Signs and broadcasts commitment transactions.', tech: ['Flask', 'Web3.py'] },
        { id: 'sol', label: 'Solidity Contract', kind: 'security', role: 'Persists immutable timestamped log commitments.', tech: ['Solidity'] },
        { id: 'geth', label: '3-Node Geth PoA', kind: 'database', role: 'Replicates Clique PoA blocks across validator & observer nodes.', tech: ['Geth', 'Docker Compose'] },
      ],
      edges: [
        { from: 'watch', to: 'api', label: 'SHA-256' },
        { from: 'api', to: 'sol', label: 'Anchor' },
        { from: 'sol', to: 'geth', label: 'PoA Block' },
      ],
    },
    featured: true,
  },
  {
    slug: 'biometrics-authentication',
    title: 'Biometrics Authentication',
    subtitle: 'Continuous Keystroke & Behavioral Auth Stack',
    summary:
      'Continuous authentication for online assessments using per-user keystroke dynamics, StandardScaler + Isolation Forest anomaly detection, and a containerized React/Node/FastAPI/MongoDB/Nginx stack.',
    problem:
      'One-time login checks fail to detect account handoff or impersonation mid-way through high-stakes online assessments.',
    solution:
      'Evaluates live typing cadence against enrolled per-user Isolation Forest baselines to compute continuous trust scores inside a Docker Compose stack automated via GitHub Actions CI/CD.',
    visibility: 'public',
    experienceKind: 'keystroke-bio',
    repoUrl: `${github}/Biometrics-Authentication`,
    categories: ['security-quantum', 'cloud-devops'],
    techStack: ['FastAPI', 'scikit-learn', 'Nginx', 'Docker Compose', 'CTF Security'],
    features: [
      'Real-time keystroke timing trust scores powered by StandardScaler and Isolation Forest.',
      'Multi-container stack (Nginx, React, Node.js, FastAPI, MongoDB) with health checks.',
      'Automated CI/CD builds and checks via GitHub Actions.',
    ],
    decisions: [
      { title: 'Per-User Anomaly Models', detail: 'Trains individual typing cadence baselines rather than a brittle global classifier.' },
    ],
    metrics: [
      { label: 'Model', value: 'IsoForest' },
      { label: 'Mode', value: 'Continuous' },
      { label: 'Stack', value: '5 Containers' },
    ],
    architecture: {
      nodes: [
        { id: 'ui', label: 'React Client', kind: 'client', role: 'Streams keystroke dwell and flight timing windows.' },
        { id: 'nginx', label: 'Nginx Proxy', kind: 'service', role: 'Routes frontend, Node.js, and FastAPI endpoints.', tech: ['Nginx'] },
        { id: 'ml', label: 'FastAPI Scorer', kind: 'ai', role: 'Scores live cadence with StandardScaler + Isolation Forest.', tech: ['FastAPI', 'scikit-learn'] },
        { id: 'db', label: 'MongoDB', kind: 'database', role: 'Stores enrolled typing profiles and trust histories.', tech: ['Docker Compose'] },
      ],
      edges: [
        { from: 'ui', to: 'nginx', label: 'Timings' },
        { from: 'nginx', to: 'ml', label: 'Score' },
        { from: 'ml', to: 'db', label: 'Baseline' },
      ],
    },
    featured: true,
  },
]

const pillars: CapabilityPillar[] = [
  {
    id: 'data-lakehouse',
    title: 'Data & Lakehouse',
    eyebrow: 'Pillar 01 · Databricks',
    accent: 'flame',
    description: 'Governed medallion pipelines, Unity Catalog, Lakebase agent memory, Genie conversational analytics, MLflow benchmarks, and PySpark ETL.',
    highlights: ['Unity Catalog', 'Lakebase & Genie', 'MLflow Lifecycle', 'Spark Declarative Pipelines'],
    skills: ['Databricks', 'MLflow', 'PySpark', 'SQL', 'SQLite'],
  },
  {
    id: 'cloud-infra',
    title: 'AWS & Cloud Infra',
    eyebrow: 'Pillar 02 · Platform',
    accent: 'blue',
    description: 'AWS SageMaker, EC2, S3, VPC, IAM, EKS, Bedrock, Docker Compose, Kubernetes (k3s/kubectl), Terraform, Nginx, and observability.',
    highlights: ['AWS SageMaker & Bedrock', 'Docker Compose & K8s', 'Prometheus · Grafana · Loki', 'Nginx & Linux'],
    skills: ['AWS SageMaker', 'Docker Compose', 'Nginx', 'Flask', 'Next.js', 'FastAPI', 'Go 1.22'],
  },
  {
    id: 'ai-ml-ops',
    title: 'AI/ML & Autonomous Ops',
    eyebrow: 'Pillar 03 · Agents & ML',
    accent: 'indigo',
    description: 'Multi-agent LangGraph pipelines, MCP tool contracts, cross-provider LLM failover, RAG studios, tabular boosting ensembles, and Playwright E2E.',
    highlights: ['LangGraph & MCP', 'Groq · Gemini · NIM', 'LightGBM · XGBoost · CatBoost', 'IBM MQ 9.4 & Playwright'],
    skills: ['LangGraph', 'Model Context Protocol (MCP)', 'RAG Pipelines', 'LightGBM', 'HistGradientBoosting', 'XGBoost', 'CatBoost', 'scikit-learn', 'Groq', 'Gemini', 'NVIDIA NIM', 'Tavily', 'LangSmith', 'Playwright E2E', 'Prometheus', 'Grafana', 'Loki', 'IBM MQ 9.4'],
  },
  {
    id: 'security-quantum',
    title: 'Security & Integrity',
    eyebrow: 'Pillar 04 · Resilience',
    accent: 'cyan',
    description: 'Private Ethereum PoA audit ledgers, SHA-256 verification, continuous keystroke biometrics, anti-spoofing checks, and competitive CTF security.',
    highlights: ['3-Node Geth PoA', 'Solidity & Web3.py', 'Isolation Forest Auth', 'CTF Security'],
    skills: ['Geth', 'Solidity', 'Web3.py', 'SHA-256', 'CTF Security'],
  },
]

const skillGroups: Record<SkillCategory, string[]> = {
  'data-lakehouse': pillars[0].skills,
  'cloud-infra': pillars[1].skills,
  'ai-ml-ops': pillars[2].skills,
  'security-quantum': pillars[3].skills,
}

const achievements: Achievement[] = [
  {
    id: 'leetcode-140',
    badge: '140+ Solved',
    title: 'LeetCode — Data Structures & Algorithms',
    organization: 'LeetCode',
    date: '2026',
    kind: 'dsa',
    summary: '140+ Data Structures & Algorithms problems solved covering graphs, dynamic programming, trees, and greedy optimization.',
    highlight: true,
  },
  {
    id: 'int-ctf-2nd',
    badge: '2nd Place',
    title: 'INT-CTF',
    organization: 'Sri Shakthi Institute of Engineering and Technology',
    date: 'Jul 2026',
    kind: 'ctf',
    summary: 'Runner-up finish (2nd Place) tackling web exploitation, cryptography, forensics, and reverse engineering challenges.',
    highlight: true,
  },
  {
    id: 'pinaka-ctf-36',
    badge: 'Rank 36 / 117',
    title: 'PINAKA CTF',
    organization: '0xBl4cKOps Online',
    date: 'Oct 2026',
    kind: 'ctf',
    summary: 'Ranked 36 out of 117 competing teams in the online national CTF qualifier.',
    highlight: true,
    image: '/assets/badges/pinaka-ctf.webp',
    imageWidth: 1250,
    imageHeight: 884,
  },
  {
    id: 'ki-ctf-23',
    badge: '23rd Place',
    title: 'KI-CTF at Yugam 2026',
    organization: 'Kumaraguru Institutions',
    date: 'Mar 2026',
    kind: 'ctf',
    summary: 'Secured 23rd Place at the Yugam 2026 Capture the Flag competition.',
    highlight: true,
    image: '/assets/badges/ki-ctf-capture-the-flag.webp',
    imageWidth: 1250,
    imageHeight: 885,
  },
  {
    id: 'hackverse-2-0',
    badge: 'Participant',
    title: 'Hackverse 2.0',
    organization: 'Karpagam College of Engineering',
    date: 'Sep 2026',
    kind: 'hackathon',
    summary: 'Active participant building rapid prototypes under hackathon constraints.',
    image: '/assets/badges/hackverse-2-0.webp',
    imageWidth: 938,
    imageHeight: 1250,
  },
  {
    id: 'hacksprint-26',
    badge: 'Participant',
    title: "HackSprint'26 24-Hour Hackathon",
    organization: 'Sri Shakthi Institute of Engineering and Technology',
    date: 'Jul 2026',
    kind: 'hackathon',
    summary: 'Completed the 24-hour intensive engineering sprint delivering a working end-to-end solution.',
    image: '/assets/badges/hacksprint-26.webp',
    imageWidth: 1250,
    imageHeight: 867,
  },
]

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Vijayaragavan G',
    headline: 'Forward Deployed Engineer | Centillion Labs (2026 – Present)',
    roleLine: 'Multi-Agent AI · Databricks · AWS & Cloud · Autonomous SRE · Security',
    bio: 'Building multi-agent AI workflows, governed Databricks Lakehouse pipelines, autonomous self-healing SRE agents, and containerized cloud deployments at Centillion Labs.',
    location: 'Tiruppur, Tamil Nadu, India',
    email,
    phone,
    availability: 'Open to High-Impact Builds',
    resumePath: '/assets/resume/vijayaragavan-g-resume.pdf',
    portfolioUrl: 'https://vijay-1806.github.io',
  },
  socials: [
    { label: 'GitHub', url: github, icon: 'github' },
    { label: 'LinkedIn', url: linkedin, icon: 'linkedin' },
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
  achievements,
  education: [],
  experience: [
    {
      role: 'Forward Deployed Engineer',
      organization: 'Centillion Labs',
      period: '2026 – Present',
      points: [
        'Built an AI-driven self-healing remediation agent for IBM MQ 9.4 (253,973 Go worker records) with LangGraph, Groq, allowlisted MCP tools, and Playwright E2E checks.',
        'Developed a 5-agent LangGraph research pipeline enriching 1,966 Databricks Partner Directory profiles with cross-provider LLM failover and 37 automated tests.',
        'Delivered leakage-free ML benchmarks (Local 70.8% → AWS SageMaker 75.0% → Databricks MLflow 77.0%) and Dockerized cloud deployments on AWS.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Why are some projects listed without repository links?',
      answer: 'Public repositories link directly to GitHub. Private architectures and sanitized case studies omit private URLs and confidential client names by design.',
    },
    {
      question: 'Where can I verify your 50 Databricks credentials?',
      answer: 'All 50 credentials are publicly verifiable in the Databricks Accredible wallet linked directly from the Databricks tab and top search.',
    },
    {
      question: 'How does the Inovalley ML pipeline avoid data leakage?',
      answer: 'It isolates a 29-feature pre-bid hybrid model (72.4% on the 699 held-out split) from the 49-feature post-outcome explainer containing reason codes.',
    },
    {
      question: 'How are autonomous SRE actions kept safe?',
      answer: 'MQ-Agent-Self-Healer exposes only allowlisted MCP restart/diagnostic tools, traces reasoning in LangSmith, and validates recovery with Playwright E2E.',
    },
  ],
}
