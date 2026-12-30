import { statSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import { portfolioData } from '../data/portfolioData.ts'
import { qrValue } from '../data/builderQr.ts'

function requireUnique(values: string[], label: string) {
  if (new Set(values).size !== values.length) throw new Error(`Duplicate ${label}`)
}

function validateAsset(path?: string) {
  if (!path) return
  const root = resolve('public')
  const file = resolve(root, '.' + path)
  if (!path.startsWith('/assets/') || !file.startsWith(root + sep) || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Missing public asset: ${path}`)
  }
}

function validateLink(value?: string) {
  if (!value) return
  if (!['https:', 'mailto:'].includes(new URL(value).protocol)) throw new Error(`Invalid link: ${value}`)
}

const { profile, projects, skills, credentials, socials } = portfolioData
validateAsset(profile.avatar?.image)
validateAsset(profile.resumePath)
validateLink(profile.portfolioUrl)
if (qrValue !== profile.portfolioUrl) throw new Error('Regenerate the QR after changing the Builder URL.')
socials.forEach(social => validateLink(social.url))
requireUnique(projects.map(project => project.slug), 'project slugs')
requireUnique(skills.map(skill => skill.name), 'skill names')
requireUnique(credentials.map(credential => credential.id), 'credential IDs')
for (const project of projects) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)) throw new Error(`Invalid slug: ${project.slug}`)
  if (project.visibility !== 'public' && project.visibility !== 'architecture-highlight' && (project.repoUrl || project.demoUrl)) {
    throw new Error(`Non-public project must not expose external links: ${project.slug}`)
  }
  const ids = project.architecture.nodes.map(node => node.id)
  requireUnique(ids, `architecture nodes in ${project.slug}`)
  for (const edge of project.architecture.edges) {
    if (!ids.includes(edge.from) || !ids.includes(edge.to)) throw new Error(`Invalid architecture edge in ${project.slug}`)
  }
  for (const tech of project.techStack) {
    if (!skills.some(skill => skill.name === tech && skill.projectSlugs.includes(project.slug))) throw new Error(`Missing skill mapping: ${tech}`)
  }
  validateAsset(project.screenshot?.image)
  validateLink(project.repoUrl)
  validateLink(project.demoUrl)
}
for (const credential of credentials) {
  validateAsset(credential.image)
  validateAsset(credential.supportingImage?.image)
  validateLink(credential.credentialUrl)
}
console.log(`Validated ${projects.length} projects, ${skills.length} skills, ${credentials.length} credentials and ${portfolioData.faqs.length} FAQs.`)
