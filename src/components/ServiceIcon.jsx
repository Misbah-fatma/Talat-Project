import { Ship, Container, Anchor, Route } from 'lucide-react'

// One icon per service area (keyed by the service id in data/services.js).
const map = { 'ocean-freight': Ship, 'container-logistics': Container, 'vessel-space': Anchor, 'shipping-coordination': Route }

export default function ServiceIcon({ id, size = 26 }) {
  const I = map[id] || Ship
  return <I size={size} strokeWidth={1.5} />
}
