'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Award, Github, Layers3, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { CREDENTIAL_COUNTS, DATABRICKS_WALLET, portfolioData as data } from '@/data/portfolioData'
import { github } from '@/lib/routes'
import { SpatialControlPlane } from '@/components/interactive/SpatialControlPlane'
import { CapabilitiesMatrix } from '@/components/interactive/CapabilitiesMatrix'
import { CredentialVault } from '@/components/interactive/CredentialVault'
import { FeaturedProjectsShowcase } from '@/components/interactive/ProjectShowcase'
import { FaqAccordion } from '@/components/interactive/FaqAccordion'
import { QrBuilderCard } from '@/components/interactive/QrBuilderCard'
import { openBuilderQr } from '@/components/layout/AppShell'
import { useState } from 'react'

export function Overview() {
  const { profile, projects, skills } = data
  const [faq, setFaq] = useState<number | null>(null)

  return (
    <div className="page-content overview">
      {/* ── Hero × 3D Spatial Control Plane ── */}
      <section className="hero-stage" aria-label="Hero and 3D Control Plane">
        <div className="hero-copy">
          <div className="hero-badge-row">
            <span className="hero-chip">
              <Sparkles size={12} /> Builder Center × Quantum Control Plane
            </span>
            <span className="hero-chip is-flame">
              <ShieldCheck size={12} /> {CREDENTIAL_COUNTS.databricksTotal} Databricks Verified
            </span>
          </div>

          <h1 className="hero-title">
            {profile.fullName}
            <br />
            <span className="hero-title-accent">Systems Builder</span>
          </h1>

          <p className="hero-subheadline">{profile.headline}</p>
          <p className="hero-bio">{profile.bio}</p>

          <div className="button-row">
            <a className="button button-primary" href="#stack-matrix">
              <Layers3 size={16} /> Explore 3D Stack
            </a>
            <a className="button" href="#credential-vault">
              <Award size={16} /> View Verified Credentials
            </a>
            {github && (
              <a className="button" href={github.url} target="_blank" rel="noopener noreferrer">
                <Github size={16} /> GitHub <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          <div className="hero-metrics-inline">
            <div className="hero-stat">
              <strong>{CREDENTIAL_COUNTS.databricksTotal}</strong>
              <span>Databricks Wallet</span>
            </div>
            <div className="hero-stat">
              <strong>{CREDENTIAL_COUNTS.claudeAcademyTotal}</strong>
              <span>Claude Academy</span>
            </div>
            <div className="hero-stat">
              <strong>{projects.length}</strong>
              <span>Featured Builds</span>
            </div>
          </div>
        </div>

        <SpatialControlPlane />
      </section>

      {/* ── Live System Status Strip ── */}
      <section className="status-strip" aria-label="System Status">
        <span className="eyebrow">Control Plane Status</span>
        {profile.location && <span><MapPin size={13} /> {profile.location}</span>}
        <span>{profile.roleLine}</span>
        <span>{skills.length} mapped capabilities</span>
        <span>
          <a className="text-link" href={DATABRICKS_WALLET.walletUrl} target="_blank" rel="noopener noreferrer">
            Accredible Wallet <ArrowUpRight size={13} />
          </a>
        </span>
      </section>

      {/* ── Interactive 3D Stack / Capabilities Matrix ── */}
      <CapabilitiesMatrix />

      {/* ── Verified Credential Vault ── */}
      <CredentialVault compact />

      {/* ── Featured Projects Showcase (with Modal/Drawer Deep-Dives) ── */}
      <FeaturedProjectsShowcase />

      {/* ── Bottom Workspace Utility Grid: FAQs + Builder QR ── */}
      <section className="overview-footer-grid" aria-label="Engineering FAQs and Builder ID">
        <div className="panel detail-panel" style={{ display: 'block' }}>
          <div className="section-title" style={{ marginBottom: 14 }}>
            <div>
              <span className="eyebrow">Architecture Notes</span>
              <h2 style={{ marginTop: 4 }}>Engineering FAQs</h2>
            </div>
            <Link className="text-link" href="/connect">
              Open CLI Terminal <ArrowRight size={14} />
            </Link>
          </div>
          <FaqAccordion active={faq} onSelect={setFaq} />
        </div>

        <QrBuilderCard onExpand={openBuilderQr} />
      </section>
    </div>
  )
}
