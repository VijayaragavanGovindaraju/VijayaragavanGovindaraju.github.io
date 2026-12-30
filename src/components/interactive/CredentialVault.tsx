'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import {
  CREDENTIAL_COUNTS,
  DATABRICKS_WALLET,
  portfolioData as data,
  type CredentialVaultTab,
} from '@/data/portfolioData'
import { CredentialCard } from './CredentialCard'

const TABS: { id: CredentialVaultTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'databricks', label: 'Databricks' },
  { id: 'claude-ai', label: 'Claude / AI' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'ctf', label: 'CTFs' },
]

export function CredentialVault({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<CredentialVaultTab>('all')
  const [showSlots, setShowSlots] = useState(!compact)

  const counts: Record<CredentialVaultTab, number> = {
    all: data.credentials.length,
    databricks: CREDENTIAL_COUNTS.databricksTotal,
    'claude-ai': CREDENTIAL_COUNTS.claudeAcademyTotal,
    cloud: data.credentials.filter(item => item.vaultTab === 'cloud').length,
    ctf: data.credentials.filter(item => item.vaultTab === 'ctf').length,
  }

  const filtered = data.credentials.filter(item => {
    const matchesTab = tab === 'all' || item.vaultTab === tab
    if (!matchesTab) return false
    if (compact) {
      if (item.configurable) return false
      if (tab === 'all') return Boolean(item.highlight)
      return true
    }
    return showSlots || !item.configurable
  })

  const visibleItems = compact ? filtered.slice(0, 9) : filtered
  const configurableCount = data.credentials.filter(item => item.configurable && (tab === 'all' || item.vaultTab === tab)).length

  return (
    <section id="credential-vault" aria-labelledby="credential-vault-heading">
      {compact && (
        <div className="section-header">
          <div>
            <span className="eyebrow">Verified Credential Vault</span>
            <h2 id="credential-vault-heading">Credentials &amp; Badges</h2>
            <p>Independently verifiable Databricks Accredible wallet, Claude Academy credentials, AWS Skill Builder labs, and NPTEL coursework.</p>
          </div>
          <Link className="text-link" href="/credentials">
            Open Full Vault <ArrowRight size={15} />
          </Link>
        </div>
      )}

      <div className="wallet-banner" style={{ marginBottom: 20 }}>
        <div>
          <span className="wallet-badge">
            <ShieldCheck size={13} /> {DATABRICKS_WALLET.provider}
          </span>
          <h3>50 Verified Databricks Credentials</h3>
          <p>{DATABRICKS_WALLET.summary}</p>
          <div className="wallet-milestones">
            {DATABRICKS_WALLET.milestones.map(milestone => (
              <span key={milestone.label} className="milestone-pill">
                {milestone.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="wallet-stats">
            <div className="wallet-stat">
              <strong>{CREDENTIAL_COUNTS.databricksTotal}</strong>
              <span>Databricks</span>
            </div>
            <div className="wallet-stat">
              <strong>{CREDENTIAL_COUNTS.claudeAcademyTotal}</strong>
              <span>Claude / AI</span>
            </div>
            <div className="wallet-stat">
              <strong>{counts.cloud}</strong>
              <span>Cloud &amp; CTF</span>
            </div>
          </div>
          <div className="button-row">
            <a
              className="button button-primary"
              href={DATABRICKS_WALLET.walletUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Databricks Wallet <ArrowUpRight size={15} />
            </a>
            {compact && (
              <Link className="button" href="/credentials">
                Browse All
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="vault-toolbar">
        <div className="vault-tabs" role="tablist" aria-label="Filter credentials by category">
          {TABS.map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className="vault-tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
            >
              {item.label}
              <span className="vault-tab-count">{counts[item.id]}</span>
            </button>
          ))}
        </div>

        {!compact && configurableCount > 0 && (
          <button
            type="button"
            className="cp-toggle"
            aria-pressed={showSlots}
            onClick={() => setShowSlots(prev => !prev)}
          >
            {showSlots ? 'Hide' : 'Show'} {configurableCount} drop-in slots
          </button>
        )}
      </div>

      <div className="credential-grid" role="tabpanel">
        {visibleItems.map(credential => (
          <CredentialCard credential={credential} key={credential.id} />
        ))}
      </div>

      {compact && (
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <span className="eyebrow">
            Showing {visibleItems.length} featured records · All badge URLs editable in src/data/credentials.ts
          </span>
          <Link className="text-link" href="/credentials">
            View Full Credential Vault <ArrowRight size={14} />
          </Link>
        </div>
      )}
    </section>
  )
}
