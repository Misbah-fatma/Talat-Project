import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import ServiceIcon from '../components/ServiceIcon.jsx'
import { groups } from '../data/services.js'

export default function ServicesPanels({ n }) {
  return (
    <section className="sec navy svc-sec">
      <div className="wrap">
        <div className="svc-head">
          <div>
            <Eyebrow n={n} light>What we do</Eyebrow>
            <Lines text="Our services" className="h-xl" />
          </div>
          <Reveal as="p" className="svc-intro" delay={.1}>Ocean freight, container logistics, vessel space solutions and shipping coordination — delivered through one network.</Reveal>
        </div>
        <ul className="svc-cards">
          {groups.map((g, i) => (
            <Reveal as="li" key={g.id} delay={i * .08}>
              <Link to={`/services#${g.id}`}>
                <span className="ic"><ServiceIcon id={g.id} /></span>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <h3>{g.title}</h3>
                <p>{g.blurb}</p>
                <span className="more">Learn more <ArrowUpRight size={16} /></span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
