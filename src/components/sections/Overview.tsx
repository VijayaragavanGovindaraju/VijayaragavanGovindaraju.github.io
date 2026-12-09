import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Award, Code2, FileDown, FolderKanban, LayoutGrid, MapPin, Terminal } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { pages } from '@/lib/routes'
import { PixelAvatar } from '@/components/interactive/PixelAvatar'
import { BauhausDivider } from '@/components/interactive/BauhausGrid'
import { ProjectCard } from '@/components/interactive/ProjectCard'

export function Overview() {
  const { profile, projects, credentials, skills } = data
  const featured = projects.filter(project => project.featured)
  const metrics = [
    { label: 'Projects', total: projects.length, href: '/projects', Icon: FolderKanban },
    { label: 'Skills', total: skills.length, href: '/stack', Icon: Code2 },
    { label: 'Credentials', total: credentials.filter(item => item.category !== 'hackathon' && item.category !== 'ctf').length, href: '/credentials', Icon: Award },
    { label: 'Hackathons & CTFs', total: credentials.filter(item => item.category === 'hackathon' || item.category === 'ctf').length, href: '/credentials#events', Icon: Terminal },
  ].filter(metric => metric.total)
  return <div className="page-content overview">
    <section className="hero panel dot-grid">
      <div className="hero-inner">
        <div className="hero-profile">
          {profile.avatar
            ? <Image src={profile.avatar.image} alt={profile.fullName} width={profile.avatar.width} height={profile.avatar.height} className="hero-avatar" priority />
            : <PixelAvatar size={62} />}
          <span className="eyebrow hero-role">{profile.headline}</span>
        </div>
        <h1>{profile.fullName}</h1>
        <p>{profile.bio}</p>
        <div className="button-row">
          {projects.length > 0 && <Link className="button button-primary" href="/projects">Explore Projects <ArrowRight size={16} /></Link>}
          {profile.resumePath && <a className="button" href={profile.resumePath} download><FileDown size={16} /> Download Resume <ArrowUpRight size={14} /></a>}
        </div>
      </div>
      <BauhausDivider />
    </section>
    {(profile.location || profile.availability || projects.length || credentials.length) && <section className="status-strip" aria-label="System Status">
      <span className="eyebrow">System Status</span>
      {profile.location && <span><MapPin size={14} />{profile.location}</span>}
      {profile.availability && <span>{profile.availability}</span>}
      {projects.length > 0 && <span>{projects.length} projects</span>}
      {credentials.length > 0 && <span>{credentials.length} credentials and events</span>}
    </section>}
    {metrics.length > 0 && <section aria-label="Quick launch" className="metric-grid">
      {metrics.map(({ label, total, href, Icon }) => <Link className="panel metric" href={href} key={label}>
        <div><span className="metric-icon"><Icon size={17} /></span><ArrowUpRight size={14} /></div>
        <strong>{total}</strong><span>{label}</span>
      </Link>)}
    </section>}
    {featured.length > 0 && <section>
      <div className="section-title"><h2>Featured projects</h2><Link className="text-link" href="/projects">Build Catalog <ArrowRight size={15} /></Link></div>
      <div className="project-grid">{featured.map(project => <ProjectCard project={project} compact key={project.slug} />)}</div>
    </section>}
    {pages.length > 1 && <section>
      <h2 className="section-heading">Workspace</h2>
      <div className="launch-grid">{pages.filter(page => page.path !== '/').map(page => <Link className="panel launch-card" key={page.path} href={page.path}>
        <LayoutGrid size={16} /><span>{page.label}</span><ArrowUpRight size={15} />
      </Link>)}</div>
    </section>}
  </div>
}
