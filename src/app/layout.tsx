import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { portfolioData } from '@/data/portfolioData'
import './globals.css'

const sans = localFont({ src: './fonts/inter.woff2', variable: '--font-sans', weight: '100 900', display: 'swap' })
const mono = localFont({ src: './fonts/jetbrains-mono.ttf', variable: '--font-mono', weight: '400', display: 'swap' })
const { profile } = portfolioData

const themeInitScript = `try{const t=localStorage.getItem('builder-theme');const m=t==='dark'?'dark':'light';document.documentElement.dataset.theme=m;document.documentElement.style.colorScheme=m}catch{document.documentElement.dataset.theme='light'}`

export const metadata: Metadata = {
  title: { default: `${profile.fullName} — ${profile.headline}`, template: `%s | ${profile.fullName}` },
  description: profile.bio,
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
