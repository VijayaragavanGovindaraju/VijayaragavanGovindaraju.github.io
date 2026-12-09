import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { CliTerminal } from '@/components/interactive/CliTerminal'
import { BuilderId, Contact } from '@/components/interactive/ConnectTools'
import { pageMetadata, pages } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/connect')

export default function ConnectPage() {
  if (!pages.some(page => page.path === '/connect')) notFound()
  return <div className="page-content">
    <header className="page-heading"><h1>Connect</h1><p>Explore the profile with CLI commands or get in touch directly.</p></header>
    <CliTerminal />
    {data.profile.portfolioUrl && <BuilderId />}
    <Contact />
  </div>
}
