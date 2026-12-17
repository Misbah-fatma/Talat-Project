import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Lines, Reveal } from '../components/animations.jsx'
import { company } from '../data/site.js'

export default function ContactCTA() {
  return (
    <section className="cta">
      <img className="cta-mark" src="/brand/emblem.png" alt="" aria-hidden="true" />
      <div className="wrap cta-in">
        <Lines text={'Moving beyond boundaries.\nConnecting global opportunities.'} className="h-xxl" />
        <Reveal delay={.2}><p className="lead">Get in touch with the {company.full} team.</p><div className="hero-ctas"><button className="btn dark" data-quote>Get a free quote <ArrowUpRight size={18} /></button><Link to="/contact" className="btn outline">Contact our team</Link></div></Reveal>
      </div>
    </section>
  )
}
