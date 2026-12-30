import { ArrowUpRight, Database, ShieldCheck, Sparkles } from 'lucide-react'
import { CREDENTIAL_COUNTS, DATABRICKS_WALLET, portfolioData as data } from '@/data/portfolioData'
import { CredentialCard } from '@/components/interactive/CredentialCard'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/databricks')

export default function DatabricksPage() {
  const databricksCards = data.credentials.filter(c => c.vaultTab === 'databricks')
  const claudeCards = data.credentials.filter(c => c.vaultTab === 'claude-ai')
  const claudeVerifiedCount = claudeCards.filter(c => c.category === 'claude-academy').length

  return (
    <div className="page-content domain-page-databricks">
      <header className="page-heading">
        <span className="hero-chip is-flame">
          <Database size={12} /> Databricks Ecosystem · 50 Verified
        </span>
        <h1>Databricks Credentials Vault</h1>
        <p>
          Independently verifiable Databricks Accredible wallet spanning Agentic AI (Lakebase Memory, Genie), AI &amp; Data Governance, Unity Gateway, Spark Declarative Pipelines, and MLflow.
        </p>
      </header>

      {/* Warm Ember Databricks Wallet Banner */}
      <section className="wallet-banner" aria-label="Databricks Accredible Wallet">
        <div>
          <span className="wallet-badge">
            <ShieldCheck size={13} /> {DATABRICKS_WALLET.provider}
          </span>
          <h3>{CREDENTIAL_COUNTS.databricksTotal} Verified Databricks Credentials</h3>
          <p>{DATABRICKS_WALLET.summary}</p>
          <div className="wallet-milestones">
            {DATABRICKS_WALLET.milestones.map(m => (
              <span key={m.label} className="milestone-pill">
                {m.label} · <em>{m.track}</em>
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="wallet-stats">
            <div className="wallet-stat">
              <strong>{CREDENTIAL_COUNTS.databricksTotal}</strong>
              <span>Databricks</span>
            </div>
            <div className="wallet-stat">
              <strong>{CREDENTIAL_COUNTS.claudeAcademyTotal}</strong>
              <span>Claude / MCP</span>
            </div>
            <div className="wallet-stat">
              <strong>Dec 26</strong>
              <span>Latest Earned</span>
            </div>
          </div>
          <div className="button-row">
            <a
              className="button button-flame"
              href={DATABRICKS_WALLET.walletUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Accredible Wallet <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Databricks Ecosystem Strip */}
      <section aria-labelledby="db-highlights-heading">
        <div className="section-header">
          <div>
            <span className="eyebrow">Featured Tracks</span>
            <h2 id="db-highlights-heading">Lakehouse &amp; Agentic AI Credentials</h2>
            <p>Highlighting Dec 2026 releases: Persistent Memory for AI Agents with Lakebase &amp; Reliable Conversational Agents with Genie.</p>
          </div>
          <a className="text-link" href={DATABRICKS_WALLET.walletUrl} target="_blank" rel="noopener noreferrer">
            Verify All 50 <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="credential-grid cascade-grid">
          {databricksCards.map(credential => (
            <CredentialCard credential={credential} key={credential.id} />
          ))}
        </div>
      </section>

      {/* Anthropic / Claude Academy Vault */}
      <section id="claude-vault" aria-labelledby="claude-heading">
        <div className="section-header">
          <div>
            <span className="hero-chip"><Sparkles size={12} /> Anthropic / Claude Academy · {CREDENTIAL_COUNTS.claudeAcademyTotal} Verified</span>
            <h2 id="claude-heading" style={{ marginTop: 8 }}>Claude API, Evals &amp; MCP Credentials</h2>
            <p>Highlighting Building with the Claude API (Dec 2026) and Model Context Protocol: Advanced Topics (Dec 2026), plus {claudeVerifiedCount} cataloged tracks below.</p>
          </div>
        </div>

        <div className="credential-grid cascade-grid">
          {claudeCards.map(credential => (
            <CredentialCard credential={credential} key={credential.id} />
          ))}
        </div>
      </section>
    </div>
  )
}
