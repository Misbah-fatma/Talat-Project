import Hero from '../sections/Hero.jsx'
import Overview from '../sections/Overview.jsx'
import ServicesPanels from '../sections/ServicesPanels.jsx'
import Approach from '../sections/Approach.jsx'
import VisionMission from '../sections/VisionMission.jsx'
import Why from '../sections/Why.jsx'
import ContactCTA from '../sections/ContactCTA.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Home() {
  usePageMeta('', 'Hyenex Global Private Limited — ocean freight, container logistics, vessel space solutions and shipping coordination. Connecting Global Trade. Simplifying Logistics.')
  let i = 0
  const n = () => `${String(++i).padStart(2, '0')} /`
  return (
    <>
      <Hero />
      <Overview n={n()} />
      <Approach n={n()} />
      <ServicesPanels n={n()} />
      <VisionMission n={n()} m={n()} />
      <Why n={n()} />
      <ContactCTA />
    </>
  )
}
