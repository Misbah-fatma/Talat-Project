import { Link } from 'react-router-dom'
import { Anchor, Ship, Building2, Globe2, ArrowUpRight, Gauge, Handshake, Users } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import Approach from '../sections/Approach.jsx'
import VisionMission from '../sections/VisionMission.jsx'
import Why from '../sections/Why.jsx'
import { company, intro, focus, connects, partners } from '../data/site.js'
import { groups } from '../data/services.js'

const nodeIcons = [Anchor, Ship, Building2, Globe2]
const focusIcons = [Gauge, Handshake, Users]

export default function About() {
  usePageMeta('About Us', 'About Hyenex Global Private Limited — our approach, vision, mission and why businesses choose us for ocean freight and logistics.')
  return (
    <>
      <PageHero crumb="About us" title={intro.title} sub="An emerging logistics and ocean freight solutions company." />

      {/* Who we are: belief + introduction */}
      <section className="sec beige ab-intro">
        <div className="wrap grid12">
          <div className="c-5">
            <Eyebrow n="01 /">Who we are</Eyebrow>
            <Reveal as="blockquote" className="ab-belief">
              <span>At <b>{company.full}</b>, we believe that</span>
              global trade deserves smarter, faster, and more reliable logistics solutions.
            </Reveal>
          </div>
          <div className="c-6 off-1 ab-text">
            <Reveal as="p" className="body-l">{intro.body[0]}</Reveal>
            <Reveal delay={.1} className="ab-focus">
              <h4>Our focus</h4>
              <ul>{focus.map((f, i) => { const I = focusIcons[i]; return <li key={f}><span className="ic"><I size={22} strokeWidth={1.6} /></span><b>{f}</b><small>{String(i + 1).padStart(2, '0')}</small></li> })}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Seamless connections */}
      <section className="sec paper ab-connect">
        <div className="wrap">
          <Eyebrow n="02 /">What we connect</Eyebrow>
          <Lines text="Seamless connections between" className="h-l" />
          <ol className="ab-nodes">
            {connects.map((c, i) => { const I = nodeIcons[i]; return (
              <Reveal as="li" key={c} delay={i * .1}><span className="ab-dot"><I size={26} strokeWidth={1.4} /></span><small>{String(i + 1).padStart(2, '0')}</small><h3>{c}</h3></Reveal>
            ) })}
          </ol>
        </div>
      </section>

      {/* Expertise + relationships */}
      <section className="sec beige ab-exp">
        <div className="wrap">
          <Eyebrow n="03 /">Our expertise</Eyebrow>
          <Lines text={'What we do,\nand who we do it with.'} className="h-xl" />
          <div className="ab-cols">
            <Reveal className="ab-col">
              <h4>Our expertise and business approach revolve around</h4>
              <ul>{groups.map((g, i) => <li key={g.id}><Link to={`/services#${g.id}`}><small>{String(i + 1).padStart(2, '0')}</small>{g.title}<ArrowUpRight size={18} /></Link></li>)}</ul>
            </Reveal>
            <Reveal className="ab-col" delay={.1}>
              <h4>By building strong relationships with</h4>
              <ul>{partners.map((p, i) => <li key={p}><Link to="/network"><small>{String(i + 1).padStart(2, '0')}</small>{p}<ArrowUpRight size={18} /></Link></li>)}</ul>
            </Reveal>
          </div>
          <Reveal as="p" className="ab-close">…we strive to deliver <em>flexible and competitive shipping solutions.</em></Reveal>
        </div>
      </section>

      <Approach n="04 /" />
      <VisionMission n="05 /" m="06 /" />
      <Why n="07 /" />

    </>
  )
}
