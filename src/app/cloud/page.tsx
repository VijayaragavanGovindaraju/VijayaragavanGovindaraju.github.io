import { Suspense } from 'react'
import { Cloud, Container, Database, Layers, Shield, Terminal } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { CredentialCard } from '@/components/interactive/CredentialCard'
import { SkillMatrix } from '@/components/interactive/SkillMatrix'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/cloud')

const INFRA_LAYERS = [
  {
    title: 'AWS Core & AI',
    Icon: Cloud,
    accent: 'blue',
    nodes: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'Lambda', 'Amazon EKS', 'AWS Bedrock', 'AWS SageMaker', 'CloudWatch'],
  },
  {
    title: 'Containers & Orchestration',
    Icon: Container,
    accent: 'cyan',
    nodes: ['Docker', 'Docker Compose', 'Kubernetes (kubectl / k3s)', 'IBM MQ 9.4', 'Nginx Reverse Proxy'],
  },
  {
    title: 'IaC, CI/CD & Observability',
    Icon: Terminal,
    accent: 'indigo',
    nodes: ['Terraform', 'Ansible', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana', 'Loki', 'Linux / Bash'],
  },
  {
    title: 'Data & Storage Tier',
    Icon: Database,
    accent: 'flame',
    nodes: ['PostgreSQL', 'Amazon RDS', 'DynamoDB', 'MySQL', 'MongoDB', 'MinIO', 'SQLite'],
  },
  {
    title: 'Networking & Security',
    Icon: Shield,
    accent: 'mint',
    nodes: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Subnetting', 'Nmap', 'TLS / IAM Policies'],
  },
] as const

export default function CloudPage() {
  const cloudCreds = data.credentials.filter(c => c.vaultTab === 'cloud')
  const awsQuest = cloudCreds.find(c => c.id === 'aws-cloud-quest-cloud-practitioner-training-badge')

  return (
    <div className="page-content domain-page-cloud">
      <header className="page-heading cloud-wave-header">
        <span className="hero-chip is-sky">
          <Cloud size={12} /> AWS &amp; Cloud Infrastructure
        </span>
        <h1>AWS, DevOps &amp; Infra Topology</h1>
        <p>
          AWS Cloud Quest badge, Skill Builder labs, Kubernetes &amp; Docker topologies, Infrastructure as Code, and observability stacks powering production builds.
        </p>
      </header>

      {/* Featured AWS Cloud Quest Spotlight */}
      {awsQuest && (
        <section className="panel cloud-spotlight" aria-label="AWS Cloud Quest highlight">
          <div className="cloud-spotlight-copy">
            <span className="hero-chip is-sky"><Layers size={12} /> Featured Training Badge · Aug 2026</span>
            <h2>AWS Cloud Quest: Cloud Practitioner</h2>
            <p>
              Hands-on, role-based AWS cloud architecture labs covering EC2 compute, VPC networking, S3 object storage, IAM least-privilege policies, RDS databases, and cloud economics.
            </p>
            <div className="tags">
              {['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'CloudFormation', 'AWS CLI'].map(tag => (
                <span key={tag} className="tag category-tag">{tag}</span>
              ))}
            </div>
          </div>
          <div className="cloud-spotlight-card">
            <CredentialCard credential={awsQuest} />
          </div>
        </section>
      )}

      {/* Interactive Floating Infra Topology */}
      <section aria-labelledby="infra-topology-heading">
        <div className="section-header">
          <div>
            <span className="eyebrow">Cloud / DevOps Topology</span>
            <h2 id="infra-topology-heading">Platform &amp; Infrastructure Stack</h2>
            <p>Every layer from AWS networking and IaC through containerized orchestration, telemetry, and storage.</p>
          </div>
        </div>
        <div className="infra-grid">
          {INFRA_LAYERS.map(({ title, Icon, accent, nodes }) => (
            <article key={title} className={`panel infra-node-card accent-${accent}`}>
              <div className="infra-card-head">
                <span className="infra-icon" aria-hidden="true"><Icon size={17} /></span>
                <h3>{title}</h3>
              </div>
              <div className="tags">
                {nodes.map(node => (
                  <span key={node} className="tag">{node}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* AWS, Cisco, Docker & Lab Badges */}
      <section aria-labelledby="cloud-badges-heading">
        <div className="section-header">
          <div>
            <span className="eyebrow">Verified Training &amp; Labs</span>
            <h2 id="cloud-badges-heading">AWS Skill Builder, Networking &amp; DevOps Badges</h2>
          </div>
        </div>
        <div className="credential-grid">
          {cloudCreds.map(credential => (
            <CredentialCard credential={credential} key={credential.id} />
          ))}
        </div>
      </section>

      {/* Technology-to-Project Matrix */}
      <Suspense fallback={<p role="status">Loading skill mappings…</p>}>
        <SkillMatrix />
      </Suspense>
    </div>
  )
}
