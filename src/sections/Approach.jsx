import { Eyebrow, Reveal } from '../components/animations.jsx'
import ScrubText from '../components/ScrubText.jsx'
import { Watermark } from '../components/Brand.jsx'
import { approach } from '../data/site.js'

export default function Approach({ n }) {
  return (
    <section className="sec paper approach">
      <Watermark />
      <div className="wrap">
        <Eyebrow n={n}>Our approach</Eyebrow>
        <Reveal as="p" className="small-note">We operate with a simple philosophy:</Reveal>
        <Reveal as="blockquote" className="philo">{approach.philosophy}</Reveal>
        <ScrubText className="statement" text={approach.text} />
      </div>
    </section>
  )
}
