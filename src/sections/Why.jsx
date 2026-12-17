import { Network, Lightbulb, HeartHandshake, BadgeCheck, Globe2, ArrowUpRight } from 'lucide-react'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import { why } from '../data/site.js'

const icons = [Network, Lightbulb, HeartHandshake, BadgeCheck, Globe2]

export default function Why({ n }) {
  return (
    <section className="sec paper">
      <div className="wrap">
        <Eyebrow n={n}>Why choose us</Eyebrow>
        <Lines text="Why Hyenex Global?" className="h-xl" />
        <ul className="vgrid why-grid">
          {why.map(([t, d], i) => { const I = icons[i] || BadgeCheck; return (
            <Reveal as="li" key={t} delay={(i % 3) * .08}><span className="ic"><I size={26} strokeWidth={1.5} /></span><h3>{t}</h3><p>{d}</p></Reveal>
          ) })}
          <Reveal as="li" className="why-cta" delay={.16}>
            <h3>Have a shipment in mind?</h3><p>Tell us what you need to move and where.</p>
            <button className="btn" data-quote>Get a quote <ArrowUpRight size={16} /></button>
          </Reveal>
        </ul>
      </div>
    </section>
  )
}
