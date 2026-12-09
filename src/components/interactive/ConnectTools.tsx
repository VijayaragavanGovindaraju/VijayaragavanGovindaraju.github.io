'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { github, linkedin } from '@/lib/routes'
import { openBuilderQr } from '@/components/layout/AppShell'
import { CopyButton, QrBuilderCard } from './QrBuilderCard'

const { profile } = data

export function BuilderId() {
  return <section className="builder-id">
    <h2 className="section-heading">Builder ID</h2>
    <QrBuilderCard onExpand={openBuilderQr} />
    <div className="button-row">
      {profile.email && <CopyButton value={profile.email} label="Copy email" />}
      {github && <CopyButton value={github.url} label="Copy GitHub URL" />}
    </div>
  </section>
}

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState('')
  const fields = [
    { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { id: 'message', label: 'Message', type: 'textarea', autoComplete: 'off' },
  ]
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!profile.email) return
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const nextErrors: Record<string, string> = {}
    if (!name) nextErrors.name = 'Enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.'
    if (!message) nextErrors.message = 'Enter a message.'
    setErrors(nextErrors)
    setStatus('')
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>(`#contact-${Object.keys(nextErrors)[0]}`)?.focus()
      return
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Email draft requested. Continue in your email app.')
  }
  if (!profile.email && !github && !linkedin) return null
  return <section className="panel detail-panel contact-panel">
    <h2>Contact</h2>
    <div className="button-row">
      {profile.email && <a className="button" href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>}
      {github && <a className="button" href={github.url} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>}
      {linkedin && <a className="button" href={linkedin.url} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} /></a>}
    </div>
    {profile.email && <form onSubmit={send} noValidate>
      {fields.map(field => {
        const id = `contact-${field.id}`
        const attrs = { id, name: field.id, required: true, autoComplete: field.autoComplete,
          'aria-invalid': Boolean(errors[field.id]), 'aria-describedby': errors[field.id] ? `${id}-error` : undefined }
        return <div className="form-field" key={field.id}>
          <label htmlFor={id}>{field.label}</label>
          {field.type === 'textarea' ? <textarea {...attrs} rows={5} maxLength={2000} /> : <input {...attrs} type={field.type} maxLength={254} />}
          {errors[field.id] && <span className="form-error" role="alert" id={`${id}-error`}>{errors[field.id]}</span>}
        </div>
      })}
      <button className="button button-primary" type="submit"><Send size={16} /> Open email draft</button>
      <p role="status">{status}</p>
    </form>}
  </section>
}
