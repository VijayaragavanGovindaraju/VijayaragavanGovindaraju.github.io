'use client'

import { type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { routeDomain } from '@/lib/routes'

export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const domain = routeDomain(pathname)
  const reduced = useReducedMotion()

  const variants = {
    overview: { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } },
    projects: { initial: { opacity: 0, x: 18, scale: 0.992 }, animate: { opacity: 1, x: 0, scale: 1 } },
    databricks: { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } },
    cloud: { initial: { opacity: 0, y: -8, scale: 0.99 }, animate: { opacity: 1, y: 0, scale: 1 } },
    ctfs: { initial: { opacity: 0, y: 8, filter: 'contrast(1.12)' }, animate: { opacity: 1, y: 0, filter: 'contrast(1)' } },
    connect: { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } },
  }[domain]

  return (
    <div className={`domain-stage domain-${domain}`}>
      {!reduced && <span key={`${domain}-${pathname}`} className={`domain-sweep is-${domain}`} aria-hidden="true" />}
      <motion.div
        key={pathname}
        initial={reduced ? false : variants.initial}
        animate={variants.animate}
        transition={{ duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}
