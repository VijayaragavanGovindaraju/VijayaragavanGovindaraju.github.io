import {
  ArrowUpRight,
  Briefcase,
  Database,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { DATABRICKS_WALLET, portfolioData as data } from '@/data/portfolioData'
import { CliTerminal } from '@/components/interactive/CliTerminal'
import { BuilderId, Contact } from '@/components/interactive/ConnectTools'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/connect')

const RESUME_SKILLS = [
  { group: 'AI, Data & Agents', items: ['LangChain', 'LangGraph', 'MCP', 'RAG', 'Claude API', 'ChromaDB', 'PySpark', 'Databricks', 'MLflow', 'LightGBM', 'XGBoost', 'CatBoost'] },
  { group: 'AWS & Cloud', items: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'Lambda', 'EKS', 'AWS Bedrock', 'AWS SageMaker', 'CloudWatch'] },
  { group: 'DevOps & Observability', items: ['Docker', 'Docker Compose', 'Kubernetes (kubectl, k3s)', 'Terraform', 'Ansible', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Grafana', 'Loki'] },
  { group: 'Backend & Security', items: ['Python', 'Go (Golang)', 'Java', 'FastAPI', 'Flask', 'Next.js', 'IBM MQ 9.4', 'Geth / Solidity', 'DSA (140+ LeetCode)'] },
]

export default function ConnectPage() {
  const { profile, experience } = data
  const github = data.socials.find(s => s.icon === 'github')
  const linkedin = data.socials.find(s => s.icon === 'linkedin')

  return (
    <div className="page-content">
      <header className="page-heading">
        <span className="eyebrow">Resume &amp; Direct Links</span>
        <h1>Resume &amp; Connect</h1>
        <p>
          Interactive resume summary for {profile.fullName} — {profile.headline}. Download the latest PDF or reach out directly.
        </p>
        <div className="button-row">
          {profile.resumePath && (
            <>
              <a className="button button-primary" href={profile.resumePath} download>
                <FileDown size={16} /> Download Resume PDF
              </a>
              <a className="button" href={profile.resumePath} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} /> Preview PDF
              </a>
            </>
          )}
          <a className="button" href={DATABRICKS_WALLET.walletUrl} target="_blank" rel="noopener noreferrer">
            <Database size={15} /> Databricks Wallet <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* Official Contact Strip */}
      <section className="contact-cards-grid" aria-label="Official contact details">
        {profile.email && (
          <a className="panel contact-mini-card" href={`mailto:${profile.email}`}>
            <Mail size={16} />
            <div>
              <span className="eyebrow">Email</span>
              <strong>{profile.email}</strong>
            </div>
          </a>
        )}
        {profile.phone && (
          <a className="panel contact-mini-card" href={`tel:${profile.phone.replace(/\s+/g, '')}`}>
            <Phone size={16} />
            <div>
              <span className="eyebrow">Phone</span>
              <strong>{profile.phone}</strong>
            </div>
          </a>
        )}
        {profile.location && (
          <div className="panel contact-mini-card">
            <MapPin size={16} />
            <div>
              <span className="eyebrow">Location</span>
              <strong>{profile.location}</strong>
            </div>
          </div>
        )}
        {github && (
          <a className="panel contact-mini-card" href={github.url} target="_blank" rel="noopener noreferrer">
            <Github size={16} />
            <div>
              <span className="eyebrow">GitHub</span>
              <strong>github.com/vijay-1806</strong>
            </div>
          </a>
        )}
        {linkedin && (
          <a className="panel contact-mini-card" href={linkedin.url} target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} />
            <div>
              <span className="eyebrow">LinkedIn</span>
              <strong>vijayaragavan-govindaraju</strong>
            </div>
          </a>
        )}
        <a className="panel contact-mini-card" href={profile.portfolioUrl} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} />
          <div>
            <span className="eyebrow">Portfolio</span>
            <strong>vijay-1806.github.io</strong>
          </div>
        </a>
      </section>

      {/* Interactive Resume Highlights */}
      <section className="panel resume-sheet" aria-label="Interactive resume highlights">
        <div className="resume-head">
          <div>
            <span className="eyebrow"><Briefcase size={12} /> Interactive Resume Summary</span>
            <h2>{profile.fullName}</h2>
            <p>{profile.headline}</p>
          </div>
          {profile.resumePath && (
            <a className="button button-small" href={profile.resumePath} download>
              <FileDown size={14} /> PDF
            </a>
          )}
        </div>

        <p className="resume-bio">{profile.bio}</p>

        {experience.map(entry => (
          <div key={entry.role} className="resume-exp-block">
            <div className="resume-exp-head">
              <h3>{entry.role} — {entry.organization}</h3>
              <span className="tag category-tag">{entry.period}</span>
            </div>
            <ul className="detail-list">
              {entry.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </div>
        ))}

        <div className="resume-skills-grid">
          {RESUME_SKILLS.map(group => (
            <div key={group.group} className="resume-skill-box">
              <span className="eyebrow">{group.group}</span>
              <div className="tags">
                {group.items.map(item => <span key={item} className="tag">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CLI Terminal + QR + Direct Mailto Form */}
      <div className="split-panels">
        <BuilderId />
        <Contact />
      </div>
      <CliTerminal />
    </div>
  )
}
