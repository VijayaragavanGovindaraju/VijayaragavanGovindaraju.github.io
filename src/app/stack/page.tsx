import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { portfolioData as data } from '@/data/portfolioData'
import { CapabilitiesMatrix } from '@/components/interactive/CapabilitiesMatrix'
import { SkillMatrix } from '@/components/interactive/SkillMatrix'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/stack')

export default function StackPage() {
  if (!data.skills.length) notFound()
  return (
    <div className="page-content">
      <header className="page-heading">
        <span className="eyebrow">Interactive 3D Stack</span>
        <h1>Capabilities &amp; Architecture Matrix</h1>
        <p>Explore the four core engineering pillars and trace where each technology is applied across builds.</p>
      </header>
      <CapabilitiesMatrix showHeader={false} />
      <Suspense fallback={<p role="status">Loading skills…</p>}>
        <SkillMatrix />
      </Suspense>
    </div>
  )
}
