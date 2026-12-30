'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Award, Code2, Expand, Flag, Terminal, Trophy } from 'lucide-react'
import { portfolioData as data, type Achievement } from '@/data/portfolioData'
import { GlitchDecodeText } from '@/components/interactive/GlitchDecodeText'
import { Modal } from '@/components/interactive/Modal'

const CTF_STATS = [
  { value: '140+', label: 'LeetCode DSA Solved', tone: 'emerald' },
  { value: '2nd', label: 'INT-CTF (Jul 2026)', tone: 'gold' },
  { value: '36 / 117', label: 'PINAKA CTF Rank', tone: 'cyan' },
  { value: '23rd', label: 'KI-CTF · Yugam 2026', tone: 'blue' },
] as const

export default function CtfsPage() {
  const reduced = useReducedMotion()
  const [preview, setPreview] = useState<Achievement | null>(null)

  return (
    <div className="page-content domain-page-ctfs">
      <header className="page-heading ctf-header-box">
        <span className="ctf-chip">
          <Terminal size={12} /> root@security:~$ ./show_rankings.sh
        </span>
        <h1>
          <GlitchDecodeText text="CTFs, Hackathons & DSA" />
        </h1>
        <p>
          Competitive security challenges, 24-hour engineering sprints, and consistent algorithmic problem solving across 2026.
        </p>
      </header>

      {/* Neon-Emerald KPI Pop Cards */}
      <section className="ctf-stats-grid" aria-label="Competition highlights">
        {CTF_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={reduced ? false : { opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 360,
              damping: 22,
              delay: reduced ? 0 : idx * 0.06,
            }}
            className={`panel ctf-stat-card tone-${stat.tone}`}
          >
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </motion.div>
        ))}
      </section>

      {/* Animated Competition Timeline */}
      <section aria-labelledby="timeline-heading">
        <div className="section-header">
          <div>
            <span className="eyebrow"><Flag size={12} /> Verified Timeline</span>
            <h2 id="timeline-heading">
              <GlitchDecodeText text="Achievements & Rankings" />
            </h2>
          </div>
        </div>

        <ol className="ctf-timeline">
          {data.achievements.map((item, idx) => {
            const Icon = item.kind === 'dsa' ? Code2 : item.kind === 'ctf' ? Trophy : Award
            return (
              <motion.li
                key={item.id}
                initial={reduced ? false : { opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : idx * 0.05 }}
                className={`panel ctf-entry ${item.highlight ? 'is-highlight' : ''}`}
              >
                <div className="ctf-entry-head">
                  <div className="tags">
                    <span className={`ctf-badge kind-${item.kind}`}>
                      <Icon size={12} /> {item.badge}
                    </span>
                    <span className="tag">{item.date}</span>
                  </div>
                  {item.image && (
                    <button
                      type="button"
                      className="button button-small"
                      onClick={() => setPreview(item)}
                    >
                      <Expand size={13} /> View Certificate
                    </button>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p className="ctf-org">{item.organization}</p>
                <p className="ctf-summary">{item.summary}</p>
              </motion.li>
            )
          })}
        </ol>
      </section>

      {preview && preview.image && preview.imageWidth && preview.imageHeight && (
        <Modal title={preview.title} onClose={() => setPreview(null)} className="credential-modal">
          <Image src={preview.image} width={preview.imageWidth} height={preview.imageHeight} alt={preview.title} />
        </Modal>
      )}
    </div>
  )
}
