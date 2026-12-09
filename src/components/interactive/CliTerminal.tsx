'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { CornerDownLeft, Terminal } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'
import { projectPath, routes } from '@/lib/routes'

const commands = {
  help: 'List available commands',
  whoami: 'Show my profile',
  projects: 'List projects',
  project: 'Inspect a project by slug',
  skills: 'List documented skills',
  credentials: 'List credentials and events',
  education: 'Show education records',
  contact: 'Show contact links',
  resume: 'Download my résumé',
  open: 'Open a portfolio route',
  clear: 'Clear the terminal',
}
const commandNames = Object.keys(commands)
const prompt = 'visitor@builder-center:~$'
type Entry = { command: string; output: ReactNode }

export function CliTerminal() {
  const router = useRouter()
  const [value, setValue] = useState('')
  const [entries, setEntries] = useState<Entry[]>([])
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const log = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [entries])

  function execute(command: string): ReactNode {
    const [name, arg] = command.split(/\s+/)
    switch (name.toLowerCase()) {
      case 'help':
        return <dl>{Object.entries(commands).map(([name, summary]) => <div key={name}><dt>{name}</dt><dd>{summary}</dd></div>)}</dl>
      case 'whoami':
        return <p>{data.profile.fullName} · {data.profile.headline}<br />{data.profile.bio}</p>
      case 'projects':
        return <ul>{data.projects.map(project => <li key={project.slug}><Link href={projectPath(project.slug)}>{project.slug}</Link> · {project.title}</li>)}</ul>
      case 'project': {
        const project = data.projects.find(item => item.slug === arg?.toLowerCase())
        return project ? <p><Link href={projectPath(project.slug)}>{project.title}</Link><br />{project.summary}<br />{project.techStack.join(', ')}</p> : 'Use project <slug>. Run projects to view available slugs.'
      }
      case 'skills':
        return data.skills.map(skill => skill.name).join(', ')
      case 'credentials':
        return <ul>{data.credentials.map(credential => <li key={credential.id}>{credential.title} · {credential.issuer}</li>)}</ul>
      case 'education':
        return data.education.length ? data.education.map(entry => `${entry.degree}, ${entry.institution} (${entry.period})`).join('; ') : 'No education records available.'
      case 'contact':
        return <ul>{data.socials.map(social => <li key={social.label}><a href={social.url} target={social.icon === 'email' ? undefined : '_blank'} rel="noopener noreferrer">{social.label}</a></li>)}</ul>
      case 'resume':
        return data.profile.resumePath ? <a href={data.profile.resumePath} download>Download résumé (PDF)</a> : 'Résumé unavailable.'
      case 'open': {
        const path = arg?.replace(/\/$/, '') || (arg === '/' ? '/' : '')
        const route = routes.find(item => item.path === path)
        if (!route) return `Available routes: ${routes.map(item => item.path).join(', ')}`
        router.push(route.path)
        return `Opening ${route.label}…`
      }
      default:
        return `Unknown command “${name}”. Type help for available commands.`
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const command = value.trim()
    if (!command) return
    setHistory(items => [...items, command])
    setCursor(null)
    setDraft('')
    setValue('')
    if (command.toLowerCase() === 'clear') {
      setEntries([])
    } else {
      const output = execute(command)
      setEntries(items => [...items, { command, output }])
    }
  }

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Tab' && !event.shiftKey) {
      if (!value.trim()) return
      const [command, fragment = ''] = value.trim().toLowerCase().split(/\s+/)
      const completions = command === 'project' && /\s/.test(value)
        ? data.projects.map(project => project.slug).filter(slug => slug.startsWith(fragment)).map(slug => `project ${slug}`)
        : commandNames.filter(name => name.startsWith(command))
      if (completions[0] && completions[0] !== value) {
        event.preventDefault()
        setValue(completions[0])
      }
    } else if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && history.length) {
      event.preventDefault()
      if (event.key === 'ArrowUp') {
        if (cursor === null) setDraft(value)
        const next = Math.max(0, (cursor ?? history.length) - 1)
        setCursor(next)
        setValue(history[next])
      } else if (cursor !== null) {
        const next = cursor + 1
        setCursor(next === history.length ? null : next)
        setValue(history[next] ?? draft)
      }
    }
  }

  return <section className="panel terminal-panel">
    <div className="panel-title"><h2><Terminal size={17} /> Ask-My-Profile Terminal</h2></div>
    <div className="terminal-log" role="log" aria-live="polite" aria-label="Terminal output" ref={log}
      onClick={event => {
        if (!(event.target instanceof HTMLElement && event.target.closest('a')) && !window.getSelection()?.toString()) input.current?.focus()
      }}>
      {!entries.length && <p>Type <button className="terminal-help" type="button" onClick={() => { setValue('help'); input.current?.focus() }}>help</button> for available commands.</p>}
      {entries.map((entry, index) => <div key={index} className="terminal-entry">
        <p className="terminal-command"><span>{prompt}</span> {entry.command}</p>
        <div>{entry.output}</div>
      </div>)}
    </div>
    <form className="terminal-input" onSubmit={submit}>
      <span aria-hidden="true">{prompt}</span>
      <input ref={input} value={value} aria-label="Terminal command" spellCheck={false} autoComplete="off" autoCapitalize="off"
        onChange={event => { setValue(event.target.value); setCursor(null) }} onKeyDown={onKey} />
      <button type="submit" className="icon-button" aria-label="Run command"><CornerDownLeft size={16} /></button>
    </form>
  </section>
}
