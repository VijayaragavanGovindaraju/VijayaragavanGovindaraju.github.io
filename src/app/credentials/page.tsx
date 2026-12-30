import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { CredentialVault } from '@/components/interactive/CredentialVault'
import { hasCredentials, pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/credentials')

export default function CredentialsPage() {
  if (!hasCredentials) notFound()
  return (
    <div className="page-content">
      <header className="page-heading">
        <span className="eyebrow">Verified Credential Vault</span>
        <h1>Credentials &amp; Badges</h1>
        <p>
          Browse verified Databricks Accredible wallet highlights (50 credentials), Claude Academy badges (18 slots), AWS Skill Builder labs, NPTEL coursework, and competitive security events.
        </p>
      </header>

      <CredentialVault />

      {data.experience.length > 0 && (
        <section id="experience">
          <h2 className="section-heading">Experience</h2>
          <ol className="timeline">
            {data.experience.map(entry => (
              <li className="panel detail-panel" key={`${entry.organization}-${entry.role}`}>
                <p className="eyebrow">{entry.period}</p>
                <h3>{entry.role}</h3>
                <p>{entry.organization}</p>
                <ul className="detail-list">
                  {entry.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
