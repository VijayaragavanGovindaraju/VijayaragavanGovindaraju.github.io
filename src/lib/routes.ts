import { portfolioData as data, type ProjectCategory, type ProjectVisibility, type SkillCategory } from '@/data/portfolioData'
import type { Metadata } from 'next'

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-agents': 'AI / Agents',
  'data-ml': 'Data / ML',
  'cloud-devops': 'Cloud / SRE',
  'security-quantum': 'Security',
}

export const visibilityLabels: Record<ProjectVisibility, string> = {
  public: 'Public Repo',
  'architecture-highlight': 'Architecture Highlight',
  'private-architecture': 'Private Architecture',
  'sanitized-case-study': 'Sanitized Case Study',
}

export const skillLabels: Record<SkillCategory, string> = {
  'data-lakehouse': 'Data & Lakehouse',
  'cloud-infra': 'AWS & Cloud Infra',
  'ai-ml-ops': 'AI/ML & Autonomous Ops',
  'security-quantum': 'Security & Integrity',
}

export type DomainKey = 'overview' | 'projects' | 'databricks' | 'cloud' | 'ctfs' | 'connect'

export function routeDomain(pathname: string): DomainKey {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/projects' || path.startsWith('/projects/')) return 'projects'
  if (path === '/databricks' || path === '/credentials') return 'databricks'
  if (path === '/cloud' || path === '/stack') return 'cloud'
  if (path === '/ctfs') return 'ctfs'
  if (path === '/connect') return 'connect'
  return 'overview'
}

export const github = data.socials.find(social => social.icon === 'github')
export const linkedin = data.socials.find(social => social.icon === 'linkedin')
export const projectPath = (slug: string) => `/projects/${slug}`
export const skillPath = (name: string) => `/cloud?skill=${encodeURIComponent(name)}`
export const hasCredentials = Boolean(data.credentials.length || data.education.length || data.experience.length)

export const pages = [
  { label: 'Overview', path: '/', description: data.profile.bio, enabled: true },
  { label: 'Projects', path: '/projects', description: 'Explore all 8 AI, ML, SRE, Cloud, and Security engineering builds.', enabled: Boolean(data.projects.length) },
  { label: 'Databricks', path: '/databricks', description: '50 verified Databricks Accredible credentials and 18 Claude/MCP badges.', enabled: true },
  { label: 'AWS & Cloud', path: '/cloud', description: 'AWS Cloud Quest badge, Cloud/DevOps stack, and infrastructure topology.', enabled: true },
  { label: 'CTFs & Hackathons', path: '/ctfs', description: 'Competitive security rankings, LeetCode 140+, and hackathon timeline.', enabled: true },
  { label: 'Resume & Connect', path: '/connect', description: 'Interactive resume highlights, PDF download, CLI, and direct contact.', enabled: true },
].filter(page => page.enabled)

export const routes = [
  ...pages,
  ...data.projects.map(project => ({ label: project.title, path: projectPath(project.slug), description: project.summary })),
]

export function pageMetadata(path: string): Metadata {
  const page = routes.find(route => route.path === path)
  const title = path === '/' ? `${data.profile.fullName} — Forward Deployed Engineer` : page?.label
  return { title, description: page?.description }
}
