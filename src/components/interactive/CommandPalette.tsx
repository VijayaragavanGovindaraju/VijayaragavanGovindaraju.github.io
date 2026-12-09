'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, CornerDownLeft, Search } from 'lucide-react'
import { searchPalette, type PaletteItem } from '@/lib/search'
import { Modal } from './Modal'

const groups = ['Pages', 'Skills', 'Actions', 'FAQs'] as const

export function CommandPalette({ onClose, onChoose }: { onClose: () => void; onChoose: (item: PaletteItem) => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = searchPalette(query)
  const id = useId()
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active, query])

  function move(delta: number) {
    if (results.length) setActive(index => (index + delta + results.length) % results.length)
  }

  return <Modal title="Search or jump to…" onClose={onClose} className="palette">
    <div className="palette-input">
      <Search size={18} />
      <input data-initial-focus value={query} role="combobox" aria-label="Search the portfolio" aria-expanded="true"
        aria-controls={id} aria-autocomplete="list" aria-activedescendant={results.length ? `${id}-${active}` : undefined}
        onChange={event => { setQuery(event.target.value); setActive(0) }}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            move(event.key === 'ArrowDown' ? 1 : -1)
          }
          if (event.key === 'Enter' && results[active]) {
            event.preventDefault()
            onChoose(results[active])
          }
        }} />
    </div>
    <div className="palette-results" id={id} role="listbox" aria-label="Portfolio results" ref={list}>
      {groups.map(group => {
        const matches = results.filter(item => item.group === group)
        if (!matches.length) return null
        return <div role="group" aria-label={group} key={group}>
          <div className="eyebrow palette-group" aria-hidden="true">{group}</div>
          {matches.map(item => {
            const index = results.indexOf(item)
            return <div role="option" aria-selected={active === index} id={`${id}-${index}`} key={item.label}
              className="palette-option" onMouseMove={() => setActive(index)}
              onMouseDown={event => event.preventDefault()} onClick={() => onChoose(item)}>
              {item.label}{active === index && <CornerDownLeft size={15} />}
            </div>
          })}
        </div>
      })}
      {!results.length && <p className="palette-empty" role="status">No matching results.</p>}
    </div>
    <div className="palette-footer"><span><ArrowUp size={13} /><ArrowDown size={13} /> Move</span><span><CornerDownLeft size={13} /> Select</span><kbd>Esc</kbd></div>
  </Modal>
}
