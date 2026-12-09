import { portfolioData as data } from '@/data/portfolioData'
import { github, routes, skillPath } from '@/lib/routes'

type Action = 'resume' | 'email' | 'github' | 'url'
export type PaletteItem = { label: string } & (
  | { group: 'Pages' | 'Skills'; href: string }
  | { group: 'Actions'; action: Action }
  | { group: 'FAQs'; index: number }
)

const actions: PaletteItem[] = []
if (data.profile.resumePath) actions.push({ group: 'Actions', label: 'Download Resume', action: 'resume' })
if (data.profile.email) actions.push({ group: 'Actions', label: 'Copy Email', action: 'email' })
if (github) actions.push({ group: 'Actions', label: 'Open GitHub', action: 'github' })
if (data.profile.portfolioUrl) actions.push({ group: 'Actions', label: 'Copy Builder URL', action: 'url' })

const index: PaletteItem[] = [
  ...routes.map(({ label, path }) => ({ group: 'Pages' as const, label, href: path })),
  ...data.skills.map(({ name }) => ({ group: 'Skills' as const, label: name, href: skillPath(name) })),
  ...actions,
  ...data.faqs.map((faq, index) => ({ group: 'FAQs' as const, label: faq.question, index })),
]

export function searchPalette(query: string) {
  const term = query.trim().toLowerCase()
  const results = index.filter(item => item.label.toLowerCase().includes(term))
  return term ? results : results.filter(item => item.group === 'Pages' || item.group === 'Actions')
}
