import { portfolioData as data } from '@/data/portfolioData'
import { github, projectPath, routes, skillPath } from '@/lib/routes'

type Action = 'resume' | 'email' | 'github' | 'url'
export type PaletteItem = { label: string } & (
  | { group: 'Pages' | 'Projects' | 'Skills'; href: string }
  | { group: 'Actions'; action: Action }
  | { group: 'FAQs'; index: number }
)

const actions: PaletteItem[] = []
if (data.profile.resumePath) actions.push({ group: 'Actions', label: 'Download Resume PDF', action: 'resume' })
if (data.profile.email) actions.push({ group: 'Actions', label: 'Copy Email (vijayaragavan183@gmail.com)', action: 'email' })
if (github) actions.push({ group: 'Actions', label: 'Open GitHub (@vijay-1806)', action: 'github' })
if (data.profile.portfolioUrl) actions.push({ group: 'Actions', label: 'Copy Portfolio URL', action: 'url' })

const index: PaletteItem[] = [
  ...routes.filter(r => !r.path.startsWith('/projects/')).map(({ label, path }) => ({ group: 'Pages' as const, label, href: path })),
  ...data.projects.map(p => ({ group: 'Projects' as const, label: p.title, href: projectPath(p.slug) })),
  ...data.skills.map(({ name }) => ({ group: 'Skills' as const, label: name, href: skillPath(name) })),
  ...actions,
  ...data.faqs.map((faq, i) => ({ group: 'FAQs' as const, label: faq.question, index: i })),
]

export function searchPalette(query: string) {
  const term = query.trim().toLowerCase()
  const results = index.filter(item => item.label.toLowerCase().includes(term))
  return term ? results : results.filter(item => item.group === 'Pages' || item.group === 'Actions')
}
