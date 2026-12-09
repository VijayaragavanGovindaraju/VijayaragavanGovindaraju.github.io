import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return <div className="page-content"><section className="panel not-found">
    <h1>Page unavailable</h1>
    <p>The requested page could not be found.</p>
    <Link className="button" href="/"><ArrowLeft size={16} /> Back to Overview</Link>
  </section></div>
}
