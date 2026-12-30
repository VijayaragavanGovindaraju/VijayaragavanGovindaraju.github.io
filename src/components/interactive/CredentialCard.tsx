'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Award, Cloud, Database, Expand, Medal, Sparkles } from 'lucide-react'
import type { Credential } from '@/data/portfolioData'
import { Modal } from './Modal'

const dateFormatter = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
const monthFormatter = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', timeZone: 'UTC' })

function formatDate(value: string) {
  if (/^\d{4}$/.test(value)) return value
  if (/^\d{4}-\d{2}$/.test(value)) return monthFormatter.format(new Date(`${value}-01T00:00:00Z`))
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? value : dateFormatter.format(parsed)
}

export function CredentialCard({ credential }: { credential: Credential }) {
  const [open, setOpen] = useState(false)
  const { image, width, height, title, issuer, date, detail, credentialUrl, supportingImage, category, configurable } = credential
  const preview = image && width && height ? { image, width, height } : null
  const isDatabricks = category === 'databricks-partner'
  const isAws = category === 'aws-certification'

  return (
    <article className={`panel credential-card ${configurable ? 'is-configurable' : ''}`}>
      {preview ? (
        <button className="credential-image" type="button" onClick={() => setOpen(true)} aria-label={`Preview ${title}`}>
          <Image src={preview.image} width={preview.width} height={preview.height} alt="" sizes="(min-width: 1250px) 280px, (min-width: 620px) 45vw, 90vw" />
          <Expand className="credential-expand" size={14} />
        </button>
      ) : (
        <div
          className={`credential-image ${isDatabricks ? 'is-databricks' : category === 'claude-academy' ? 'is-claude' : isAws ? 'is-aws' : ''}`}
          aria-hidden="true"
        >
          {isDatabricks ? <Database size={34} /> : category === 'claude-academy' ? <Sparkles size={32} /> : isAws ? <Cloud size={34} /> : category === 'nptel' ? <Award size={32} /> : <Medal size={32} />}
        </div>
      )}

      <div className="credential-info">
        <div className="tags">
          {isDatabricks && <span className="tag is-flame-tag">Databricks</span>}
          {category === 'claude-academy' && <span className="tag category-tag">Claude Academy</span>}
          {isAws && <span className="tag is-sky-tag">AWS Badge</span>}
          {category === 'ctf' && <span className="tag is-emerald-tag">CTF</span>}
          {category === 'hackathon' && <span className="tag is-emerald-tag">Hackathon</span>}
        </div>
        <h3>{title}</h3>
        <p>{issuer}</p>
        {date && <p className="credential-date">{date.split('/').map(formatDate).join(' – ')}</p>}
        {detail && <p>{detail}</p>}
        {credentialUrl && (
          <a className="text-link" href={credentialUrl} target="_blank" rel="noopener noreferrer">
            {isDatabricks ? 'Verify in Wallet' : 'Verify Credential'} <ArrowUpRight size={14} />
          </a>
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
