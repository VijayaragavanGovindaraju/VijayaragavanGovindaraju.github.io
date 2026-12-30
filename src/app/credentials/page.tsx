import DatabricksPage from '@/app/databricks/page'
import { pageMetadata } from '@/lib/routes'

export const generateMetadata = () => pageMetadata('/databricks')

export default function CredentialsPage() {
  return <DatabricksPage />
}
