import { Overview } from '@/components/sections/Overview'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/')

export default function HomePage() {
  return <Overview />
}
