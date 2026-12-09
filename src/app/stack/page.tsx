import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { SkillMatrix } from '@/components/interactive/SkillMatrix'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/stack')

export default function StackPage() {
  if (!data.skills.length) notFound()
  return <div className="page-content">
    <header className="page-heading"><h1>Capabilities &amp; Architecture Matrix</h1><p>Select a skill to see the projects that use it.</p></header>
    <Suspense fallback={<p role="status">Loading skills…</p>}><SkillMatrix /></Suspense>
  </div>
}
