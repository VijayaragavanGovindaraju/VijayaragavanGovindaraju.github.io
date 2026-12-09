'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { projectPath, skillLabels, skillPath } from '@/lib/routes'

const groups = Object.entries(skillLabels).map(([category, label]) => ({
  label, skills: data.skills.filter(skill => skill.category === category),
})).filter(group => group.skills.length)

export function SkillMatrix() {
  const params = useSearchParams()
  const selected = data.skills.find(skill => skill.name.toLowerCase() === params.get('skill')?.toLowerCase())
  const projects = selected ? data.projects.filter(project => selected.projectSlugs.includes(project.slug)) : []
  return <>
    <div className="skill-groups">{groups.map(group => <section className="panel detail-panel" key={group.label}>
      <h2>{group.label}</h2>
      <div className="tags">{group.skills.map(skill => <Link className="tag tag-link" key={skill.name} href={skillPath(skill.name)}
        aria-current={selected === skill ? 'true' : undefined} scroll={false}>{skill.name}</Link>)}</div>
    </section>)}</div>
    {selected && <section className="panel detail-panel skill-selection" aria-live="polite">
      <h2>{selected.name}</h2>
      <p>Used in {projects.length} of {data.projects.length} projects</p>
      {data.projects.length > 0 && <progress value={projects.length} max={data.projects.length} aria-label="Usage across projects" />}
      {projects.length > 0 && <ul>{projects.map(project => <li key={project.slug}>
        <Link className="text-link" href={projectPath(project.slug)}>{project.title} <ArrowUpRight size={14} /></Link>
      </li>)}</ul>}
    </section>}
    {data.projects.length > 0 && <section>
      <h2 className="section-heading">Usage across projects</h2>
      <div className="matrix-scroll panel" tabIndex={0} aria-label="Scrollable skill matrix">
        <table className="matrix">
          <thead><tr><th scope="col">Skill</th>{data.projects.map(project => <th scope="col" key={project.slug}>
            <Link href={projectPath(project.slug)}>{project.title}</Link>
          </th>)}</tr></thead>
          <tbody>{data.skills.map(skill => <tr key={skill.name} className={selected === skill ? 'selected' : undefined}>
            <th scope="row"><Link href={skillPath(skill.name)} scroll={false}>{skill.name}</Link></th>
            {data.projects.map(project => {
              const used = skill.projectSlugs.includes(project.slug)
              return <td key={project.slug}><span aria-hidden="true" className={`matrix-cell ${used ? 'used' : ''}`} /><span className="sr-only">{used ? 'Used' : 'No documented use'}</span></td>
            })}
          </tr>)}</tbody>
        </table>
      </div>
    </section>}
  </>
}
