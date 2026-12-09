import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  experimental: { workerThreads: true, useTypeScriptCli: false, webpackBuildWorker: false, cpus: 2 },
  images: { unoptimized: true },
  poweredByHeader: false,
}

export default config
