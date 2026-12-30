'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Database,
  FileDown,
  FileText,
  FolderKanban,
  Github,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { CREDENTIAL_COUNTS, DATABRICKS_WALLET, portfolioData as data } from '@/data/portfolioData'
import { github } from '@/lib/routes'
import { AnimatedHeroCanvas } from '@/components/interactive/AnimatedHeroCanvas'
import { FeaturedProjectsShowcase } from '@/components/interactive/ProjectShowcase'

const DOMAIN_CARDS = [
  {
    href: '/projects',
    title: 'Projects',
    stat: '8 Curated Builds',
    desc: 'Interactive domain experiences: ML benchmark race, SRE healer simulator, failover router, PoA hash verifier, and keystroke sparkline.',
    accent: 'indigo',
    Icon: FolderKanban,
  },
  {
    href: '/databricks',
    title: 'Databricks & AI',
    stat: `${CREDENTIAL_COUNTS.databricksTotal} Verified + ${CREDENTIAL_COUNTS.claudeAcademyTotal} Claude`,
    desc: 'Full Accredible wallet featuring Lakebase agent memory, Genie conversational agents, Unity Catalog, and MCP advanced credentials.',
    accent: 'flame',
    Icon: Database,
  },
  {
    href: '/cloud',
    title: 'AWS & Cloud',
    stat: 'Cloud Quest · K8s · IaC',
    desc: 'AWS Cloud Quest badge, Skill Builder labs, Docker/Kubernetes infra topology, Prometheus/Grafana/Loki, and Terraform skills.',
    accent: 'blue',
    Icon: Cloud,
  },
  {
    href: '/ctfs',
    title: 'CTFs & Hackathons',
    stat: '140+ LeetCode · 2nd INT-CTF',
    desc: 'Competitive security rankings including PINAKA CTF (36/117), KI-CTF (23rd), Hackverse 2.0, and HackSprint’26.',
    accent: 'mint',
    Icon: Trophy,
  },
] as const

export function Overview() {
  const { profile } = data
  const reduced = useReducedMotion()

  return (
    <div className="page-content overview">
      {/* ── Crisp Hero + Interactive Signal Canvas (No 3D Tray!) ── */}
      <section className="hero-stage" aria-label="Introduction and live highlights">
        <div className="hero-copy">
          <div className="hero-badge-row">
            <span className="hero-chip">
              <Sparkles size={12} /> Forward Deployed Engineer
            </span>
            <span className="hero-chip is-flame">
              <Database size={12} /> {CREDENTIAL_COUNTS.databricksTotal} Databricks Verified
            </span>
          </div>

          <h1 className="hero-title">
            {profile.fullName}
            <br />
            <span className="hero-title-accent">AI, Data &amp; Cloud Systems</span>
          </h1>

          <p className="hero-subheadline">{profile.headline}</p>
          <p className="hero-bio">{profile.bio}</p>

          <div className="button-row">
            <Link className="button button-primary" href="/projects">
              <FolderKanban size={16} /> Explore 8 Projects
            </Link>
            {profile.resumePath && (
              <a className="button" href={profile.resumePath} download>
                <FileDown size={16} /> Resume PDF
              </a>
            )}
            {github && (
              <a className="button" href={github.url} target="_blank" rel="noopener noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <div className="hero-meta-strip">
            {profile.location && <span><MapPin size={13} /> {profile.location}</span>}
            <span>{profile.roleLine}</span>
          </div>
        </div>

        <AnimatedHeroCanvas />
      </section>

      {/* ── Interactive Domain Preview Grid ── */}
      <section aria-labelledby="domains-heading">
        <div className="section-header">
          <div>
            <span className="eyebrow">Explore Workspace</span>
            <h2 id="domains-heading">Focused Engineering Domains</h2>
          </div>
          <a className="text-link" href={DATABRICKS_WALLET.walletUrl} target="_blank" rel="noopener noreferrer">
            Databricks Wallet <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="domain-preview-grid">
          {DOMAIN_CARDS.map(({ href, title, stat, desc, accent, Icon }, index) => (
            <motion.div
              key={href}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduced ? 0 : 0.32, delay: reduced ? 0 : index * 0.05 }}
            >
              <Link href={href} className={`panel domain-card accent-${accent}`}>
                <div className="domain-card-top">
                  <span className="domain-card-icon" aria-hidden="true"><Icon size={18} /></span>
                  <span className="domain-card-stat">{stat}</span>
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <span className="text-link">Open {title} <ArrowRight size={14} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Featured Builds (Interactive Drawer + Fit-to-View Architecture) ── */}
      <FeaturedProjectsShowcase limit={4} />

      {/* ── Clean Resume & Connect CTA Banner ── */}
      <section className="panel cta-banner" aria-label="Resume and connect">
        <div>
          <span className="eyebrow">Let’s Build</span>
          <h2>Interactive Resume &amp; Direct Contact</h2>
          <p>Review experience at Centillion Labs, download the latest PDF resume, or launch the CLI terminal.</p>
        </div>
        <div className="button-row">
          <Link className="button button-primary" href="/connect">
            <FileText size={16} /> Resume &amp; Connect
          </Link>
          {profile.resumePath && (
            <a className="button" href={profile.resumePath} download>
              <FileDown size={15} /> Download PDF
            </a>
          )}
        </div>
      </section>
    </div>
  )
}
