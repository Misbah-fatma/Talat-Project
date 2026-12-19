import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Lines, Reveal } from '../components/animations.jsx'
import { Swoosh, PortWave } from '../components/Brand.jsx'
import { intro, serviceLine } from '../data/site.js'

// Letterhead-style hero: white page, gold/green swoosh top-right, emblem, port on the wave.
export default function Hero() {
  return (
    <section className="hero">
      <Swoosh />
      <div className="wrap hero-grid">
        <div className="hero-in">
          <Reveal mount className="eyebrow"><i>—</i><span>Hyenex Global Private Limited</span></Reveal>
          <Lines mount as="h1" className="hero-h" text={intro.title} delay={.15} stagger={.07} />
          <Reveal mount delay={.8} as="p" className="lead">{intro.lead}</Reveal>
          <Reveal mount delay={.95} className="svc-line">{serviceLine.map((s, i) => <span key={s}>{i > 0 && <i>/</i>}{s}</span>)}</Reveal>
          <Reveal mount delay={1.1} className="hero-ctas"><Link to="/about" className="btn dark">Discover Hyenex <ArrowUpRight size={18} /></Link><button className="btn outline" data-quote>Request a quote</button></Reveal>
        </div>
        <motion.div className="hero-emblem" initial={{ opacity: 0, scale: .92, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.4, delay: .3, ease: [.22, .8, .24, 1] }}>
          <img src="/brand/logo.png" alt="Hyenex Global Private Limited" />
        </motion.div>
      </div>
      <PortWave className="hero-wave" />
    </section>
  )
}
