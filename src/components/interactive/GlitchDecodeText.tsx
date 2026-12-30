'use client'

import { useEffect, useState } from 'react'

const GLYPHS = '01#@$%&*+=?<>/[]'

export function GlitchDecodeText({ text, className = '' }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text)

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    let frame = 0
    const totalFrames = Math.max(12, Math.min(22, text.length))
    const timer = window.setInterval(() => {
      frame += 1
      const progress = frame / totalFrames
      const resolvedCount = Math.floor(progress * text.length)
      if (frame >= totalFrames) {
        setDisplay(text)
        window.clearInterval(timer)
        return
      }
      const next = text
        .split('')
        .map((char, index) => {
          if (char === ' ' || char === '&' || index < resolvedCount) return char
          return GLYPHS[(index * 7 + frame * 3) % GLYPHS.length]
        })
        .join('')
      setDisplay(next)
    }, 32)
    return () => window.clearInterval(timer)
  }, [text])

  return <span className={className} aria-label={text}>{display}</span>
}
