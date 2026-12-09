'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { projectPath } from '@/lib/routes'
import { BauhausGrid } from '@/components/interactive/BauhausGrid'
import { FaqAccordion } from '@/components/interactive/FaqAccordion'
import { QrBuilderCard } from '@/components/interactive/QrBuilderCard'

export function RightRail({ onQr, faq, onFaq }: { onQr: () => void; faq: number | null; onFaq: (index: number | null) => void }) {
  const path = usePathname().replace(/\/+$/, '') || '/'
  const current = data.projects.find(project => projectPath(project.slug) === path)
  const related = current ? data.projects.filter(project => project.slug !== current.slug
    && project.techStack.some(tech => current.techStack.includes(tech))) : []
  return <aside className="right-rail" aria-label="Builder profile and engineering FAQs">
    <BauhausGrid />
    <QrBuilderCard onExpand={onQr} />
    {related.length > 0 && <section className="related">
      <h2 className="rail-heading">Related projects</h2>
      <ul>{related.map(project => <li key={project.slug}><Link href={projectPath(project.slug)}>{project.title}<ArrowUpRight size={14} /></Link></li>)}</ul>
    </section>}
    <FaqAccordion active={faq} onSelect={onFaq} />
  </aside>
}
