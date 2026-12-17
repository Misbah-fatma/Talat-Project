import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ServiceIcon from '../components/ServiceIcon.jsx'
import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { groups } from '../data/services.js'
import { intro, partners, approach } from '../data/site.js'

export default function Services() {
  usePageMeta('Services', 'Ocean freight, container logistics, vessel space solutions and shipping coordination from Hyenex Global Private Limited.')
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => { const el = document.querySelector(hash); if (el) window.__lenis ? window.__lenis.scrollTo(el, { offset: -100, duration: 1.4 }) : el.scrollIntoView() }, 1100)
    return () => clearTimeout(t)
  }, [hash])

  return (
    <>
      <PageHero crumb="Services" title={'What\nwe do.'} sub={intro.body[1]} />
      <section className="sec beige">
        <div className="wrap">
          <ul className="svc-list">
            {groups.map((g, i) => (
              <Reveal as="li" key={g.id} id={g.id} className="svc-row" delay={.05}>
                <span className="ic"><ServiceIcon id={g.id} size={30} /></span>
                <div className="svc-row-t"><small>{String(i + 1).padStart(2, '0')}</small><h2>{g.title}</h2></div>
                <p>{g.blurb}</p>
                <button className="btn outline sm" data-quote>Request a quote <ArrowUpRight size={16} /></button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec navy">
        <div className="wrap">
          <Eyebrow n="02 /" light>Our network</Eyebrow>
          <Lines text={approach.philosophy.replaceAll('. ', '.\n')} className="h-xl" />
          <ul className="partners">{partners.map((p, i) => <Reveal as="li" key={p} delay={i * .06}><small>{String(i + 1).padStart(2, '0')}</small>{p}</Reveal>)}</ul>
          <Reveal delay={.2}><Link to="/network" className="ulink light" style={{ marginTop: 40 }}>Explore our network <ArrowUpRight size={16} /></Link></Reveal>
        </div>
      </section>
    </>
  )
}
