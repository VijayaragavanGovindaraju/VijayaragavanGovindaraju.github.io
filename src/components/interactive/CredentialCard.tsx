'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Award, Database, Expand, Medal, Sparkles } from 'lucide-react'
import type { Credential } from '@/data/portfolioData'
import { Modal } from './Modal'

const dateFormatter = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
const formatDate = (value: string) => (value.length === 4 ? value : dateFormatter.format(new Date(value)))

export function CredentialCard({ credential }: { credential: Credential }) {
  const [open, setOpen] = useState(false)
  const { image, width, height, title, issuer, date, detail, credentialUrl, supportingImage, category, configurable } = credential
  const preview = image && width && height ? { image, width, height } : null
  const isDatabricks = category === 'databricks-partner'

  return (
    <article className={`panel credential-card ${configurable ? 'is-configurable' : ''}`}>
      {preview ? (
        <button className="credential-image" type="button" onClick={() => setOpen(true)} aria-label={`Preview ${title}`}>
          <Image src={preview.image} width={preview.width} height={preview.height} alt="" sizes="(min-width: 1250px) 280px, (min-width: 620px) 45vw, 90vw" />
          <Expand className="credential-expand" size={14} />
        </button>
      ) : (
        <div
          className={`credential-image ${isDatabricks ? 'is-databricks' : configurable ? 'is-configurable' : ''}`}
          aria-hidden="true"
        >
          {isDatabricks ? <Database size={36} /> : category === 'claude-academy' ? <Sparkles size={32} /> : category === 'nptel' ? <Award size={34} /> : <Medal size={34} />}
        </div>
      )}

      <div className="credential-info">
        <div className="tags">
          {isDatabricks && <span className="tag" style={{ color: 'var(--flame)', borderColor: 'var(--flame-border)', background: 'var(--flame-tint)' }}>Databricks</span>}
          {category === 'claude-academy' && <span className="tag category-tag">Claude Academy</span>}
          {category === 'nptel' && <span className="tag category-tag">NPTEL</span>}
          {category === 'ctf' && <span className="tag">CTF</span>}
          {category === 'hackathon' && <span className="tag">Hackathon</span>}
          {configurable && <span className="tag">Configurable Slot</span>}
        </div>
        <h3>{title}</h3>
        <p>{issuer}</p>
        {date && <p className="credential-date">{date.split('/').map(formatDate).join(' – ')}</p>}
        {detail && <p>{detail}</p>}
        {credentialUrl ? (
          <a className="text-link" href={credentialUrl} target="_blank" rel="noopener noreferrer">
            {isDatabricks ? 'Verify in Wallet' : 'Verify Credential'} <ArrowUpRight size={14} />
          </a>
        ) : (
          <span className="eyebrow" style={{ marginTop: 'auto', paddingTop: 6 }}>
            Add URL in credentials.ts
          </span>
        )}
      </div>

      {open && preview && (
        <Modal title={title} onClose={() => setOpen(false)} className="credential-modal">
          <Image src={preview.image} width={preview.width} height={preview.height} alt={title} />
          {supportingImage && (
            <Image src={supportingImage.image} width={supportingImage.width} height={supportingImage.height} alt={`${title} completion certificate`} />
          )}
        </Modal>
      )}
    </article>
  )
}
