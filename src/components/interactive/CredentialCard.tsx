'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Expand, Medal } from 'lucide-react'
import type { Credential } from '@/data/portfolioData'
import { Modal } from './Modal'

const dateFormatter = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })
const formatDate = (value: string) => value.length === 4 ? value : dateFormatter.format(new Date(value))

export function CredentialCard({ credential }: { credential: Credential }) {
  const [open, setOpen] = useState(false)
  const { image, width, height, title, issuer, date, detail, credentialUrl, supportingImage } = credential
  const preview = image && width && height ? { image, width, height } : null
  return <article className="panel credential-card">
    {preview ? <button className="credential-image" type="button" onClick={() => setOpen(true)} aria-label={`Preview ${title}`}>
      <Image src={preview.image} width={preview.width} height={preview.height} alt="" sizes="(min-width: 1250px) 280px, (min-width: 620px) 45vw, 90vw" />
      <Expand className="credential-expand" size={15} />
    </button> : <div className="credential-image" aria-hidden="true"><Medal size={42} /></div>}
    <div className="credential-info">
      <h3>{title}</h3><p>{issuer}</p>
      {date && <p className="credential-date">{date.split('/').map(formatDate).join(' – ')}</p>}
      {detail && <p>{detail}</p>}
      {credentialUrl && <a className="text-link" href={credentialUrl} target="_blank" rel="noopener noreferrer">Verify <ArrowUpRight size={14} /></a>}
    </div>
    {open && preview && <Modal title={title} onClose={() => setOpen(false)} className="credential-modal">
      <Image src={preview.image} width={preview.width} height={preview.height} alt={title} />
      {supportingImage && <Image src={supportingImage.image} width={supportingImage.width} height={supportingImage.height} alt={`${title} completion certificate`} />}
    </Modal>}
  </article>
}
