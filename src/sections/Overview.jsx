import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import { intro } from '../data/site.js'

export default function Overview({ n }) {
  return (
    <section className="sec beige ov">
      <div className="wrap ov-grid">
        <div>
          <Eyebrow n={n}>Who we are</Eyebrow>
          <Lines text="About Us" className="h-xl" />
          <Reveal as="p" className="ov-lead" delay={.1}>{intro.lead}</Reveal>
        </div>
        <Reveal className="ov-text" delay={.15}>
          {intro.body.map((p, i) => <p key={i}>{p}</p>)}
          <Link to="/about" className="ulink">More about us <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
    </section>
  )
}
