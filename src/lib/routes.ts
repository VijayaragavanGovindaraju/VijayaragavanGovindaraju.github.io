import { portfolioData as data, type ProjectCategory, type SkillCategory } from '@/data/portfolioData'
import type { Metadata } from 'next'

export const categoryLabels: Record<ProjectCategory, string> = {
  'ai-agents': 'AI / Agents',
  'cloud-devops': 'Cloud / DevOps',
  'security-blockchain': 'Security / Blockchain',
  'full-stack': 'Full-Stack',
}

export const skillLabels: Record<SkillCategory, string> = {
  'ai-agents': 'AI / Agents',
  'cloud-devops': 'Cloud & DevOps',
  'backend-languages': 'Backend / Languages',
  'security-networking': 'Security & Networking',
}

export const github = data.socials.find(social => social.icon === 'github')
export const linkedin = data.socials.find(social => social.icon === 'linkedin')
export const projectPath = (slug: string) => `/projects/${slug}`
export const skillPath = (name: string) => `/stack?skill=${encodeURIComponent(name)}`
export const hasCredentials = Boolean(data.credentials.length || data.education.length || data.experience.length)

export const pages = [
  { label: 'Overview', path: '/', description: data.profile.bio, enabled: Boolean(data.profile.fullName) },
  { label: 'Projects', path: '/projects', description: 'Explore project case studies and interactive architecture diagrams.', enabled: Boolean(data.projects.length) },
  { label: 'Stack', path: '/stack', description: 'Explore skills and see where they are used across projects.', enabled: Boolean(data.skills.length) },
  { label: 'Credentials', path: '/credentials', description: 'Browse verified badges, training records, events and experience.', enabled: hasCredentials },
  { label: 'Connect', path: '/connect', description: 'Find contact links, the profile terminal and the Builder QR.', enabled: Boolean(data.profile.portfolioUrl || data.profile.email || data.socials.length) },
].filter(page => page.enabled)

export const routes = [
  ...pages,
  ...data.projects.map(project => ({ label: project.title, path: projectPath(project.slug), description: project.summary })),
]

export function pageMetadata(path: string): Metadata {
  const page = routes.find(route => route.path === path)
  const title = path === '/' ? data.profile.headline : page?.label
  return { title, description: page?.description }
}
