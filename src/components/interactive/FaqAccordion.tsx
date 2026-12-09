'use client'

import { useId } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { portfolioData as data } from '@/data/portfolioData'

export function FaqAccordion({ active, onSelect }: { active: number | null; onSelect: (index: number | null) => void }) {
  const id = useId()
  const reduced = useReducedMotion()
  if (!data.faqs.length) return null
  return <section className="faq" id="engineering-faqs">
    <h2 className="rail-heading">Engineering FAQs</h2>
    {data.faqs.map((faq, index) => {
      const open = active === index
      return <div key={faq.question} className="faq-row">
        <button id={`${id}-button-${index}`} type="button" aria-expanded={open} aria-controls={`${id}-panel-${index}`}
          onClick={() => onSelect(open ? null : index)}>
          <span>{faq.question}</span>{open ? <Minus size={15} /> : <Plus size={15} />}
        </button>
        <div id={`${id}-panel-${index}`} aria-labelledby={`${id}-button-${index}`} role="region" aria-hidden={!open}>
          <AnimatePresence initial={false}>
            {open && <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
              transition={{ duration: reduced ? 0 : 0.17 }} style={{ overflow: 'hidden' }}><p>{faq.answer}</p></motion.div>}
          </AnimatePresence>
        </div>
      </div>
    })}
  </section>
}
