import CloudPage from '@/app/cloud/page'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/cloud')

export default function StackPage() {
  return <CloudPage />
}
