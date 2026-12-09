import { notFound } from 'next/navigation'
import { portfolioData as data, type Credential } from '@/data/portfolioData'
import { CredentialCard } from '@/components/interactive/CredentialCard'
import { hasCredentials, pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/credentials')

const groups: { id: string; title: string; categories: Credential['category'][] }[] = [
  { id: 'aws-certifications', title: 'AWS Certifications', categories: ['aws-certification'] },
  { id: 'badges', title: 'Digital Badges', categories: ['badge'] },
  { id: 'certificates', title: 'Other Certificates', categories: ['certificate'] },
  { id: 'events', title: 'Hackathons & CTFs', categories: ['hackathon', 'ctf'] },
  { id: 'awards', title: 'Awards', categories: ['award'] },
]

export default function CredentialsPage() {
  if (!hasCredentials) notFound()
  return <div className="page-content">
    <header className="page-heading"><h1>Credentials</h1><p>Training, badges, competition records and professional experience.</p></header>
    {groups.map(group => {
      const credentials = data.credentials.filter(credential => group.categories.includes(credential.category))
      if (!credentials.length) return null
      return <section key={group.id} id={group.id}>
        <h2 className="section-heading">{group.title}</h2>
        <div className="credential-grid">{credentials.map(credential => <CredentialCard credential={credential} key={credential.id} />)}</div>
      </section>
    })}
    {data.education.length > 0 && <section><h2 className="section-heading">Education</h2><ol className="timeline">
      {data.education.map(entry => <li className="panel detail-panel" key={entry.institution}><p className="eyebrow">{entry.period}</p><h3>{entry.degree}</h3><p>{entry.institution}</p>{entry.details && <p>{entry.details}</p>}</li>)}
    </ol></section>}
    {data.experience.length > 0 && <section><h2 className="section-heading">Experience</h2><ol className="timeline">
      {data.experience.map(entry => <li className="panel detail-panel" key={`${entry.organization}-${entry.role}`}>
        <p className="eyebrow">{entry.period}</p><h3>{entry.role}</h3><p>{entry.organization}</p>
        <ul className="detail-list">{entry.points.map(point => <li key={point}>{point}</li>)}</ul>
      </li>)}
    </ol></section>}
  </div>
}
