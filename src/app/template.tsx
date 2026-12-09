'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { animate } from 'framer-motion'

export default function Template({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!container.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const transition = animate(container.current, { opacity: [0, 1], y: [6, 0] }, { duration: 0.15 })
    return () => transition.stop()
  }, [])

  return <div ref={container}>{children}</div>
}
