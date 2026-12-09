export type SocialLink = { label: string; url: string; icon: 'github' | 'linkedin' | 'email' | 'web' | 'x' | 'other' }
export type ArchitectureNode = {
  id: string
  label: string
  kind: 'client' | 'service' | 'database' | 'api' | 'queue' | 'external' | 'security' | 'ai' | 'other'
  role: string
  tech?: string[]
}
export type ArchitectureEdge = { from: string; to: string; label?: string }
export type ProjectCategory = 'ai-agents' | 'cloud-devops' | 'security-blockchain' | 'full-stack'
export type Project = {
  slug: string
  title: string
  summary: string
  problem: string
  solution: string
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
export type SkillCategory = 'ai-agents' | 'cloud-devops' | 'backend-languages' | 'security-networking'
export type Skill = { name: string; category: SkillCategory; projectSlugs: string[] }
export type ImageAsset = { image: string; width: number; height: number }
export type Credential = {
  id: string
  title: string
  issuer: string
  category: 'aws-certification' | 'badge' | 'certificate' | 'hackathon' | 'ctf' | 'award'
  date?: string
  credentialUrl?: string
  image?: string
  width?: number
  height?: number
  supportingImage?: ImageAsset
  detail?: string
}
export type Education = { institution: string; degree: string; period: string; details?: string }
export type Experience = { role: string; organization: string; period: string; points: string[] }
export type Faq = { question: string; answer: string }
export type PortfolioData = {
  profile: {
    fullName: string
    headline: string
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
    title: 'Self-Healing IBM MQ Agent',
    summary: 'Autonomous messaging diagnostics and remediation for IBM MQ.',
    problem: 'Queue backlogs and stalled channels can interrupt IBM MQ message flow.',
    solution: 'A LangGraph agent uses MCP diagnostic tools to monitor messaging health and automate recovery steps for stalled channels.',
    repoUrl: `${github}/MQ-Agent-Self-Healer`,
    categories: ['ai-agents', 'cloud-devops'],
    techStack: ['Python', 'LangGraph', 'Model Context Protocol (MCP)', 'IBM MQ', 'Docker'],
    features: ['Monitors queue depth, channel status and dead-letter queues.', 'Diagnoses channel failures and restarts stalled channels.'],
    decisions: [{ title: 'MCP diagnostics', detail: 'Integrates diagnostic tools with automated remediation workflows.' }],
    metrics: [],
    architecture: {
      nodes: [
        { id: 'mq', label: 'IBM MQ', kind: 'queue', role: 'Provides queue depth, channel status and dead-letter queue signals.', tech: ['IBM MQ'] },
        { id: 'mcp', label: 'MCP Diagnostics', kind: 'api', role: 'Exposes messaging diagnostics to the agent.', tech: ['Model Context Protocol (MCP)'] },
        { id: 'agent', label: 'LangGraph Agent', kind: 'ai', role: 'Uses the diagnostics to detect messaging bottlenecks.', tech: ['Python', 'LangGraph'] },
        { id: 'remediation', label: 'Remediation', kind: 'service', role: 'Restarts stalled channels to restore message flow.' },
      ],
      edges: [{ from: 'mq', to: 'mcp', label: 'Telemetry' }, { from: 'mcp', to: 'agent', label: 'Diagnostics' }, { from: 'agent', to: 'remediation', label: 'Recovery' }],
    },
    featured: true,
  },
  {
    slug: 'databricks-partner-researcher',
    title: 'Databricks Partner Multi-Agent Research System',
    summary: 'A LangGraph pipeline for discovering and verifying Databricks partner leadership and contact records.',
    problem: 'Enriching partner directory records requires matching companies to the right domains and verifying leadership information against sources.',
    solution: 'A five-agent state graph coordinates company identity, leadership and contact research before verification, with model failover and persistent checkpoints.',
    repoUrl: `${github}/databricks-partner-researcher`,
    categories: ['ai-agents'],
    techStack: ['Python', 'LangGraph', 'Groq', 'Gemini', 'NVIDIA NIM', 'Tavily', 'SQLite', 'Databricks'],
    features: ['Extracts and enriches partner profiles.', 'Validates verbatim source quotes and checks domains for spoofing.', 'Persists asynchronous checkpoints and retries failures.'],
    decisions: [{ title: 'Cross-provider failover', detail: 'Model routing spans Groq, Gemini and NVIDIA NIM.' }, { title: 'Persistent checkpoints', detail: 'SQLite stores asynchronous checkpoints for retry handling.' }],
    metrics: [{ label: 'Partner profiles enriched', value: '1,966' }, { label: 'Agents', value: '5' }, { label: 'Unit and network tests', value: '37' }],
    architecture: {
      nodes: [
        { id: 'directory', label: 'Partner Directory', kind: 'external', role: 'Supplies the partner companies for enrichment.', tech: ['Databricks'] },
        { id: 'supervisor', label: 'Supervisor', kind: 'ai', role: 'Orchestrates the LangGraph state graph.', tech: ['LangGraph'] },
        { id: 'identity', label: 'Identity', kind: 'ai', role: 'Resolves company identity.' },
        { id: 'leadership', label: 'Leadership', kind: 'ai', role: 'Researches CEO and CTO information.' },
        { id: 'contact', label: 'Contact', kind: 'ai', role: 'Researches company contact records.' },
        { id: 'verify', label: 'Verification', kind: 'security', role: 'Validates verbatim source quotes and checks domains for spoofing.' },
        { id: 'sqlite', label: 'Checkpoints', kind: 'database', role: 'Persists asynchronous checkpoints.', tech: ['SQLite'] },
      ],
      edges: [
        { from: 'directory', to: 'supervisor' }, { from: 'supervisor', to: 'identity' }, { from: 'supervisor', to: 'leadership' },
        { from: 'supervisor', to: 'contact' }, { from: 'identity', to: 'verify' }, { from: 'leadership', to: 'verify' },
        { from: 'contact', to: 'verify' }, { from: 'supervisor', to: 'sqlite', label: 'State' },
      ],
      notes: 'The diagram shows the documented agent responsibilities and conceptual flow through the state graph.',
    },
    featured: true,
  },
  {
    slug: 'biometrics-authentication',
    title: 'BioAuth',
    summary: 'Continuous authentication for online assessments using keystroke timing.',
    problem: 'Online assessments need a way to evaluate whether typing behavior continues to match an enrolled user.',
    solution: 'Per-user anomaly detection evaluates live keystroke timings against enrolled baselines to produce trust scores.',
    repoUrl: `${github}/Biometrics-Authentication`,
    categories: ['security-blockchain', 'full-stack', 'cloud-devops'],
    techStack: ['Python', 'FastAPI', 'scikit-learn', 'React', 'Node.js', 'MongoDB', 'Nginx', 'Docker', 'Docker Compose', 'GitHub Actions'],
    features: ['Evaluates live keystroke timings.', 'Deploys a multi-container stack with health checks and named volumes.'],
    decisions: [{ title: 'Per-user anomaly detection', detail: 'Uses StandardScaler and Isolation Forest to evaluate typing against enrolled baselines.' }, { title: 'Container orchestration', detail: 'Docker Compose defines the multi-container stack, with GitHub Actions for CI/CD.' }],
    metrics: [],
    architecture: {
      nodes: [
        { id: 'react', label: 'React Interface', kind: 'client', role: 'Provides the web interface for online assessments.', tech: ['React'] },
        { id: 'proxy', label: 'Nginx', kind: 'service', role: 'Provides the reverse proxy in the container stack.', tech: ['Nginx'] },
        { id: 'backend', label: 'Node.js Backend', kind: 'service', role: 'Provides the application backend.', tech: ['Node.js'] },
        { id: 'model', label: 'Anomaly Detection', kind: 'security', role: 'Evaluates live keystroke timings using per-user models.', tech: ['FastAPI', 'scikit-learn'] },
        { id: 'storage', label: 'MongoDB', kind: 'database', role: 'Provides persistent database storage.', tech: ['MongoDB'] },
      ],
      edges: [{ from: 'react', to: 'proxy' }, { from: 'proxy', to: 'backend' }, { from: 'backend', to: 'model' }, { from: 'backend', to: 'storage' }],
      notes: 'This is a conceptual application flow based on the résumé’s stack and model description.',
    },
    featured: true,
  },
  {
    slug: 'logchain-audit-integrity',
    title: 'LogChain',
    summary: 'A private blockchain system for tamper-evident audit logs.',
    problem: 'Audit records need an integrity reference that can reveal changes to a log after it has been recorded.',
    solution: 'LogChain anchors SHA-256 commitments on a private Ethereum network using a Solidity contract.',
    repoUrl: `${github}/LogChain-Audit-Integrity`,
    categories: ['security-blockchain', 'cloud-devops'],
    techStack: ['Python', 'Flask', 'Geth', 'Solidity', 'Web3.py', 'SHA-256', 'Docker', 'Docker Compose', 'GitHub Actions'],
    features: ['Anchors SHA-256 commitments for audit logs.', 'Containerizes the API, file watcher, validator and observer.', 'Automates validation tests and builds using GitHub Actions.'],
    decisions: [{ title: 'Private Clique network', detail: 'Uses Geth and Clique Proof of Authority for the private Ethereum network.' }],
    metrics: [],
    architecture: {
      nodes: [
        { id: 'watcher', label: 'File Watcher', kind: 'service', role: 'Watches audit-log files.' },
        { id: 'api', label: 'LogChain API', kind: 'api', role: 'Provides the application API for audit-log integrity.', tech: ['Python', 'Flask'] },
        { id: 'contract', label: 'Solidity Contract', kind: 'security', role: 'Anchors SHA-256 commitments on the private network.', tech: ['Solidity', 'SHA-256', 'Web3.py'] },
        { id: 'geth', label: 'Private Ethereum', kind: 'database', role: 'Records commitments on a private network with validator and observer nodes.', tech: ['Geth'] },
      ],
      edges: [{ from: 'watcher', to: 'api' }, { from: 'api', to: 'contract', label: 'Commitment' }, { from: 'contract', to: 'geth' }],
    },
    featured: false,
  },
]

const skillGroups: Record<SkillCategory, string[]> = {
  'ai-agents': ['LangChain', 'LangGraph', 'Model Context Protocol (MCP)', 'Retrieval-Augmented Generation (RAG)', 'Claude', 'ChromaDB', 'PySpark', 'Databricks', 'scikit-learn', 'Groq', 'Gemini', 'NVIDIA NIM', 'Tavily', 'AWS Bedrock'],
  'cloud-devops': ['EC2', 'S3', 'Virtual Private Cloud (VPC)', 'Identity and Access Management (IAM)', 'Amazon RDS', 'Lambda', 'Amazon EKS', 'CloudWatch', 'Docker', 'Docker Compose', 'Kubernetes', 'kubectl', 'k3s', 'Terraform', 'Ansible', 'Git', 'GitHub Actions', 'Jenkins', 'Linux', 'Bash', 'Prometheus', 'Grafana', 'Nginx'],
  'backend-languages': ['Python', 'Go (Golang)', 'Java', 'FastAPI', 'Flask', 'REST APIs', 'Data Structures and Algorithms (DSA)', 'PostgreSQL', 'DynamoDB', 'MySQL', 'MongoDB', 'MinIO', 'SQLite', 'IBM MQ', 'React', 'Node.js'],
  'security-networking': ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Subnetting', 'Nmap', 'Geth', 'Solidity', 'Web3.py', 'SHA-256'],
}

const credentials: Credential[] = [
  {
    "id": "aws-cloud-quest-cloud-practitioner-training-badge",
    "title": "AWS Cloud Quest: Cloud Practitioner – Training Badge",
    "issuer": "AWS Training and Certification",
    "date": "2026-08-23",
    "category": "badge",
    "image": "/assets/badges/aws-cloud-quest-cloud-practitioner-training-badge.webp",
    "width": 601,
    "height": 601,
    "supportingImage": {
      "image": "/assets/badges/aws-cloud-quest-cloud-practitioner-completion-certificate.webp",
      "width": 1250,
      "height": 966
    }
  },
  {
    "id": "networking-basics",
    "title": "Networking Basics",
    "issuer": "Cisco Networking Academy",
    "date": "2026-06-12",
    "category": "badge",
    "image": "/assets/badges/networking-basics.webp",
    "width": 650,
    "height": 650,
    "supportingImage": {
      "image": "/assets/badges/networking-basics-completion-certificate.webp",
      "width": 1250,
      "height": 847
    }
  },
  {
    "id": "aws-security-training-secure-monitor-investigate-cloud-threats",
    "title": "AWS Security Training: Secure, Monitor & Investigate Cloud Threats",
    "issuer": "InfosecTrain",
    "date": "2026-10-21",
    "category": "certificate",
    "image": "/assets/badges/aws-security-training-secure-monitor-investigate-cloud-threats.webp",
    "width": 1250,
    "height": 899
  },
  {
    "id": "digital-forensics-and-incident-response-workshop",
    "title": "Digital Forensics and Incident Response Workshop",
    "issuer": "Sri Shakthi Institute of Engineering and Technology",
    "date": "2025-03-21/2025-03-22",
    "category": "certificate",
    "image": "/assets/badges/digital-forensics-and-incident-response-workshop.webp",
    "width": 1250,
    "height": 938
  },
  {
    "id": "yugam-expert-sessions-workshop",
    "title": "Yugam Expert Sessions Workshop",
    "issuer": "Kumaraguru Institutions",
    "date": "2026-03-02",
    "category": "certificate",
    "image": "/assets/badges/yugam-expert-sessions-workshop.webp",
    "width": 1250,
    "height": 884
  },
  {
    "id": "ai-capabilities-and-limitations",
    "title": "AI capabilities and limitations",
    "issuer": "Claude Academy",
    "date": "2026-12-09",
    "category": "badge",
    "image": "/assets/badges/ai-capabilities-and-limitations.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/dc80da37e5004e118fe3a2b4a459e408"
  },
  {
    "id": "building-effective-human-agent-teams-beta",
    "title": "Building effective human-agent teams (beta)",
    "issuer": "Claude Academy",
    "date": "2026-12-09",
    "category": "badge",
    "image": "/assets/badges/building-effective-human-agent-teams-beta.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/d077fe268d38b7bd0ff2d112fbdaaf02"
  },
  {
    "id": "claude-101",
    "title": "Claude 101",
    "issuer": "Claude Academy",
    "date": "2026-12-04",
    "category": "badge",
    "image": "/assets/badges/claude-101.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/52e8ee8e73d903447e07de09f67c3cf3"
  },
  {
    "id": "claude-code-101",
    "title": "Claude Code 101",
    "issuer": "Claude Academy",
    "date": "2026-12-04",
    "category": "badge",
    "image": "/assets/badges/claude-code-101.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/b59af416097ac0afbbd76b4012e83899"
  },
  {
    "id": "claude-code-in-action",
    "title": "Claude Code in action",
    "issuer": "Claude Academy",
    "date": "2026-12-07",
    "category": "badge",
    "image": "/assets/badges/claude-code-in-action.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/a31ef5bbd9fd674d38787c34e062abfc"
  },
  {
    "id": "claude-platform-101",
    "title": "Claude Platform 101",
    "issuer": "Claude Academy",
    "date": "2026-12-04",
    "category": "badge",
    "image": "/assets/badges/claude-platform-101.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/42a5c368cbdfb5376e4d16a25ca24023"
  },
  {
    "id": "introduction-to-claude-cowork",
    "title": "Introduction to Claude Cowork",
    "issuer": "Claude Academy",
    "date": "2026-12-06",
    "category": "badge",
    "image": "/assets/badges/introduction-to-claude-cowork.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/796938d838582c32b913f17880259119"
  },
  {
    "id": "introduction-to-claude-tag",
    "title": "Introduction to Claude Tag",
    "issuer": "Claude Academy",
    "date": "2026-12-09",
    "category": "badge",
    "image": "/assets/badges/introduction-to-claude-tag.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/b2d2f723d7ed3263fbd442a0d797956c"
  },
  {
    "id": "introduction-to-evals",
    "title": "Introduction to evals",
    "issuer": "Claude Academy",
    "date": "2026-12-07",
    "category": "badge",
    "image": "/assets/badges/introduction-to-evals.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/51694664d15424eb4afddb3eb26a3980"
  },
  {
    "id": "introduction-to-model-context-protocol",
    "title": "Introduction to Model Context Protocol",
    "issuer": "Claude Academy",
    "date": "2026-12-06",
    "category": "badge",
    "image": "/assets/badges/introduction-to-model-context-protocol.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/af968ad77e730b1958b8c7279e33e9bd"
  },
  {
    "id": "model-context-protocol-advanced-topics",
    "title": "Model Context Protocol: Advanced topics",
    "issuer": "Claude Academy",
    "date": "2026-12-06",
    "category": "badge",
    "image": "/assets/badges/model-context-protocol-advanced-topics.webp",
    "width": 1250,
    "height": 916,
    "credentialUrl": "https://academy.claude.com/verify/fe3d27e3d8310c86e1829ae4c1249adb"
  },
  {
    "id": "advanced-testing-practices-using-aws-devops-tools",
    "title": "Advanced Testing Practices Using AWS DevOps Tools",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-28",
    "category": "certificate",
    "image": "/assets/badges/advanced-testing-practices-using-aws-devops-tools.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "artificial-intelligence-fundamentals",
    "title": "Artificial Intelligence Fundamentals",
    "issuer": "IBM SkillsBuild",
    "date": "2026-08-19",
    "category": "certificate",
    "image": "/assets/badges/artificial-intelligence-fundamentals.webp",
    "width": 1250,
    "height": 966,
    "credentialUrl": "https://www.credly.com/badges/18223c0f-2bd4-4cf9-8ca7-4b25eea9c8b2"
  },
  {
    "id": "aws-command-line-interface-aws-cli-getting-started",
    "title": "AWS Command Line Interface (AWS CLI) Getting Started",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-22",
    "category": "certificate",
    "image": "/assets/badges/aws-command-line-interface-aws-cli-getting-started.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "aws-cloud-practitioner-essentials",
    "title": "AWS Cloud Practitioner Essentials",
    "issuer": "AWS Training and Certification",
    "date": "2026-08-18",
    "category": "certificate",
    "image": "/assets/badges/aws-cloud-practitioner-essentials.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "working-with-aws-codecommit",
    "title": "Working with AWS CodeCommit",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-22",
    "category": "certificate",
    "image": "/assets/badges/working-with-aws-codecommit.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "aws-technical-essentials",
    "title": "AWS Technical Essentials",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-13",
    "category": "certificate",
    "image": "/assets/badges/aws-technical-essentials.webp",
    "width": 484,
    "height": 374
  },
  {
    "id": "creating-an-amazon-virtual-private-cloud-vpc-with-aws-cloudformation",
    "title": "Creating an Amazon Virtual Private Cloud (VPC) with AWS CloudFormation",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-24",
    "category": "certificate",
    "image": "/assets/badges/creating-an-amazon-virtual-private-cloud-vpc-with-aws-cloudformation.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "devops-engineer-learning-plan-includes-labs",
    "title": "DevOps Engineer Learning Plan (includes Labs)",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-30",
    "category": "certificate",
    "image": "/assets/badges/devops-engineer-learning-plan-includes-labs.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "docker-training-course-for-the-absolute-beginner",
    "title": "Docker Training Course for the Absolute Beginner",
    "issuer": "KodeKloud",
    "date": "2026-09-24",
    "category": "certificate",
    "image": "/assets/badges/docker-training-course-for-the-absolute-beginner.webp",
    "width": 800,
    "height": 566
  },
  {
    "id": "getting-started-with-devops-on-aws",
    "title": "Getting Started with DevOps on AWS",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-20",
    "category": "certificate",
    "image": "/assets/badges/getting-started-with-devops-on-aws.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "launching-and-managing-a-web-application-with-aws-cloudformation",
    "title": "Launching and Managing a Web Application with AWS CloudFormation",
    "issuer": "AWS Training and Certification",
    "date": "2026-10-30",
    "category": "certificate",
    "image": "/assets/badges/launching-and-managing-a-web-application-with-aws-cloudformation.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "python-for-beginners",
    "title": "Python for Beginners",
    "issuer": "Simplilearn SkillUp",
    "date": "2026-01-08",
    "category": "certificate",
    "image": "/assets/badges/python-for-beginners.webp",
    "width": 1250,
    "height": 884
  },
  {
    "id": "introduction-to-amazon-virtual-private-cloud-vpc",
    "title": "Introduction to Amazon Virtual Private Cloud (VPC)",
    "issuer": "AWS Training and Certification",
    "date": "2026-11-01",
    "category": "certificate",
    "image": "/assets/badges/introduction-to-amazon-virtual-private-cloud-vpc.webp",
    "width": 1250,
    "height": 966
  },
  {
    "id": "hacksprint-26",
    "title": "HACKSPRINT’26",
    "issuer": "Sri Shakthi Institute of Engineering and Technology",
    "date": "2026-07-22/2026-07-23",
    "category": "hackathon",
    "image": "/assets/badges/hacksprint-26.webp",
    "width": 1250,
    "height": 867,
    "detail": "Participation in the 24-hour hackathon."
  },
  {
    "id": "hackverse-2-0",
    "title": "Hackverse 2.0",
    "issuer": "Karpagam College of Engineering",
    "date": "2026-09-25",
    "category": "hackathon",
    "image": "/assets/badges/hackverse-2-0.webp",
    "width": 938,
    "height": 1250,
    "detail": "Certificate of appreciation for active participation."
  },
  {
    "id": "pinaka-ctf",
    "title": "PINAKA CTF",
    "issuer": "National Forensic Sciences University, Chennai Campus",
    "date": "2026",
    "category": "ctf",
    "image": "/assets/badges/pinaka-ctf.webp",
    "width": 1250,
    "height": 884,
    "detail": "Qualifier-round participation."
  },
  {
    "id": "h4ckc0n",
    "title": "h4ckc0n",
    "issuer": "ESYA",
    "date": "2026",
    "category": "ctf",
    "image": "/assets/badges/h4ckc0n.webp",
    "width": 1188,
    "height": 840,
    "detail": "Team 0xBl4ckOps placed 13th in the Low AI bracket and 57th overall."
  },
  {
    "id": "ki-ctf-capture-the-flag",
    "title": "KI CTF – Capture the Flag",
    "issuer": "Kumaraguru Institutions",
    "date": "2026-03-03",
    "category": "ctf",
    "image": "/assets/badges/ki-ctf-capture-the-flag.webp",
    "width": 1250,
    "height": 885,
    "detail": "Participation at Yugam."
  }
]

const email = 'vijayaragavan183@gmail.com'

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Vijayaragavan G',
    headline: 'Forward Deployed Engineer',
    bio: 'I build multi-agent AI workflows, automated messaging diagnostics, and containerized cloud deployments at Centillion Labs. My work includes LangGraph pipelines, MCP integrations, and Python automation on AWS.',
    location: 'Tiruppur, Tamil Nadu, India',
    email,
    resumePath: '/assets/resume/vijayaragavan-g-resume.pdf',
    portfolioUrl: github,
  },
  socials: [
    { label: 'GitHub', url: github, icon: 'github' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/vijayaragavan-govindaraju', icon: 'linkedin' },
    { label: 'Email', url: `mailto:${email}`, icon: 'email' },
  ],
  projects,
  skills: (Object.keys(skillGroups) as SkillCategory[]).flatMap(category => skillGroups[category].map(name => ({
    name, category, projectSlugs: projects.filter(project => project.techStack.includes(name)).map(project => project.slug),
  }))),
  credentials,
  education: [],
  experience: [{
    role: 'Forward Deployed Engineer', organization: 'Centillion Labs', period: '2026 – Present',
    points: ['Built an AI-driven IBM MQ remediation agent to monitor queue health, diagnose channel failures and automate recovery.', 'Developed a two-level LangGraph research pipeline that enriched 1,966 Databricks Partner Directory records.', 'Implemented LLM routing, MCP tools and Dockerized service deployments on AWS.'],
  }],
  faqs: [
    { question: 'What do you work on as a Forward Deployed Engineer?', answer: 'At Centillion Labs I build multi-agent workflows, messaging diagnostics and containerized cloud deployments.' },
    { question: 'How do you use MCP?', answer: 'The IBM MQ agent uses MCP diagnostic tools to assess messaging health and trigger recovery workflows.' },
    { question: 'How do you verify partner research?', answer: 'The LangGraph research system validates verbatim source quotes, checks company domains for spoofing and stores checkpoints in SQLite.' },
    { question: 'How does BioAuth evaluate a user?', answer: 'It compares live keystroke timings against an enrolled typing baseline using per-user StandardScaler and Isolation Forest models.' },
    { question: 'How does LogChain verify audit-log integrity?', answer: 'It anchors SHA-256 commitments on a private Clique Ethereum network using a Solidity contract.' },
    { question: 'Which tools do you use for container-based deployment?', answer: 'The BioAuth and LogChain stacks use Docker Compose and GitHub Actions to support containerized delivery.' },
  ],
}
