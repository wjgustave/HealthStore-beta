import { getDeviceClassExplainer } from '@/lib/deviceClassExplainer'
import { Details } from '@/components/nhsuk/Details'

export function DeviceClassDetails({ deviceClass }: { deviceClass: string }) {
  const explainer = getDeviceClassExplainer(deviceClass)
  if (!explainer) return null

  return <Details summary={explainer.summary} text={explainer.body} />
}
