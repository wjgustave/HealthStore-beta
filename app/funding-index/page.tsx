import { permanentRedirect } from 'next/navigation'

/** Legacy `/funding-index` — funding index is off for now. */
export default function FundingIndexRedirect() {
  permanentRedirect('/')
}
