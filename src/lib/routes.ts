import { portfolioData as data, type ProjectCategory, type ProjectVisibility, type SkillCategory } from '@/data/portfolioData'
import type { Metadata } from 'next'

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-agents': 'AI / Agents',
  'cloud-devops': 'Cloud / Infra',
  'security-quantum': 'Security / Quantum',
  'data-ml': 'Data / ML',
}

export const visibilityLabels: Record<ProjectVisibility, string> = {
  public: 'Public Repo',
  'architecture-highlight': 'Architecture Highlight',
  'active-build': 'Active Build',
  'private-architecture': 'Private Architecture',
  'research-highlight': 'Research Highlight',
  'sanitized-case-study': 'Sanitized Case Study',
}

export const skillLabels: Record<SkillCategory, string> = {
  'data-lakehouse': 'Data & Lakehouse',
  'cloud-infra': 'Cloud & Infra',
  'ai-ml-ops': 'AI/ML & Autonomous Ops',
  'security-quantum': 'Security & Quantum',
}

export const github = data.socials.find(social => social.icon === 'github')
export const linkedin = data.socials.find(social => social.icon === 'linkedin')
export const projectPath = (slug: string) => `/projects/${slug}`
export const skillPath = (name: string) => `/stack?skill=${encodeURIComponent(name)}`
export const hasCredentials = Boolean(data.credentials.length || data.education.length || data.experience.length)

export const pages = [
  { label: 'Control Plane', path: '/', description: data.profile.bio, enabled: Boolean(data.profile.fullName) },
  { label: 'Projects', path: '/projects', description: 'Explore public repositories and architectural case studies.', enabled: Boolean(data.projects.length) },
  { label: '3D Stack', path: '/stack', description: 'Explore the four-pillar capabilities matrix and project mappings.', enabled: Boolean(data.skills.length) },
  { label: 'Credentials', path: '/credentials', description: 'Verify Databricks Accredible wallet, Claude Academy, AWS, and NPTEL credentials.', enabled: hasCredentials },
  { label: 'Connect', path: '/connect', description: 'Contact links, interactive profile terminal, and Builder QR.', enabled: Boolean(data.profile.portfolioUrl || data.profile.email || data.socials.length) },
].filter(page => page.enabled)

export const routes = [
  ...pages,
  ...data.projects.map(project => ({ label: project.title, path: projectPath(project.slug), description: project.summary })),
]

export function pageMetadata(path: string): Metadata {
  const page = routes.find(route => route.path === path)
  const title = path === '/' ? `${data.profile.fullName} — ${data.profile.headline}` : page?.label
  return { title, description: page?.description }
}
