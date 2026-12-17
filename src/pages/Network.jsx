import { Link } from 'react-router-dom'
import { Ship, Boxes, Route, Warehouse, ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ScrubText from '../components/ScrubText.jsx'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { approach, partnerRoles, pillars, connects, mission } from '../data/site.js'

const icons = [Ship, Boxes, Route, Warehouse]

export default function Network() {
  usePageMeta('Our Network', 'One Network. Multiple Solutions. Seamless Connectivity. The vessel operators, NVOCCs, freight forwarders and logistics partners behind Hyenex Global.')
  return (
    <>
      <PageHero crumb="Our network" title={'One network.\nMultiple solutions.'} sub="By building strong relationships with vessel operators, NVOCCs, freight forwarders, and logistics partners, we strive to deliver flexible and competitive shipping solutions." />

      {/* Hub: Hyenex in the middle of its partners */}
      <section className="sec navy nw-hub-sec">
        <div className="wrap">
          <Eyebrow n="01 /" light>Our partners</Eyebrow>
          <Lines text="The ecosystem behind every shipment." className="h-l" />
          <div className="nw-hub">
            <Reveal className="nw-core"><img src="/brand/emblem-light.png" alt="Hyenex Global" /><span>Hyenex Global</span></Reveal>
            {partnerRoles.map(([t, d], i) => { const I = icons[i]; return (
              <Reveal key={t} className={`nw-node n${i}`} delay={.1 + i * .08}>
                <span className="ic"><I size={24} strokeWidth={1.5} /></span>
                <h3>{t}</h3><p>{d}</p>
              </Reveal>
            ) })}
          </div>
        </div>
      </section>

      {/* Three pillars of the philosophy */}
      <section className="sec beige">
        <div className="wrap">
          <Eyebrow n="02 /">Our philosophy</Eyebrow>
          <Reveal as="blockquote" className="philo">{approach.philosophy}</Reveal>
          <ol className="nw-pillars">
            {pillars.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * .1}><small>{String(i + 1).padStart(2, '0')}</small><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* From port to market */}
      <section className="sec paper">
        <div className="wrap grid12">
          <div className="c-5">
            <Eyebrow n="03 /">How it comes together</Eyebrow>
            <Lines text={'From port\nto market.'} className="h-xl" />
          </div>
          <div className="c-6 off-1">
            <ScrubText className="statement" text={approach.text} />
            <Reveal as="ul" className="nw-route">{connects.map(c => <li key={c}>{c}</li>)}</Reveal>
          </div>
        </div>
      </section>

      {/* Commitments from the mission */}
      <section className="sec beige nw-commit">
        <div className="wrap">
          <Eyebrow n="04 /">Our commitment to partners</Eyebrow>
          <div className="nw-commit-grid">
            <Reveal as="p" className="nw-big">{mission[1]}</Reveal>
            <Reveal as="p" className="nw-big" delay={.1}>{mission[4]}</Reveal>
          </div>
          <Reveal className="nw-cta" delay={.15}>
            <p>Have a shipment that needs the right partners?</p>
            <button className="btn dark" data-quote>Get a quote <ArrowUpRight size={18} /></button>
            <Link to="/contact" className="btn outline">Contact us</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
