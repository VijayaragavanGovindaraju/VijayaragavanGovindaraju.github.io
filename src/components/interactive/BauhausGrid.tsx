export function BauhausGrid() {
  return <svg className="bauhaus" viewBox="0 0 300 300" role="img" aria-label="Nine geometric tiles in coral, sky blue, mint, amber, magenta and violet">
    <rect width="300" height="300" fill="var(--canvas)" />
    <rect x="100" width="100" height="100" fill="var(--surface-subtle)" />
    <rect x="200" y="100" width="100" height="100" fill="var(--surface-subtle)" />
    <rect y="200" width="100" height="100" fill="var(--surface-subtle)" />
    <rect x="100" y="100" width="100" height="100" fill="var(--line)" />
    <path d="M0 100V0a100 100 0 0 1 100 100Z" fill="#ff3621" />
    <circle cx="150" cy="50" r="31" fill="#06b6d4" />
    <path d="M200 0h100v100A100 100 0 0 1 200 0Z" fill="#10b981" />
    <path d="M0 150a50 50 0 0 1 100 0Z" fill="#f59e0b" />
    <rect x="125" y="125" width="50" height="50" fill="#0066FF" />
    <rect x="224" y="114" width="52" height="72" rx="26" fill="#4f46e5" />
    <path d="M0 300h100V200A100 100 0 0 0 0 300Z" fill="#38bdf8" />
    <path d="M100 250h100a50 50 0 0 1-100 0Z" fill="#4ade80" />
    <circle cx="250" cy="250" r="28" fill="#facc15" />
    <path d="M100 0v300m100-300v300M0 100h300M0 200h300" stroke="#e2e8f0" strokeWidth="1" />
  </svg>
}

export function BauhausDivider() {
  return <svg className="bauhaus-divider" viewBox="0 0 144 12" aria-hidden="true">
    <path d="M0 12V0a12 12 0 0 1 12 12Z" fill="#f87171" />
    <circle cx="24" cy="6" r="6" fill="#38bdf8" />
    <path d="M36 0h12v12A12 12 0 0 1 36 0Z" fill="#4ade80" />
    <rect x="60" width="12" height="12" fill="#facc15" />
    <rect x="84" width="24" height="12" rx="6" fill="#f472b6" />
    <path d="M114 12h30" stroke="#0066FF" />
  </svg>
}
