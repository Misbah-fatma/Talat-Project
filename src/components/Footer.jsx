import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { company, mainNav, serviceLine } from '../data/site.js'
import { groups } from '../data/services.js'
import { Logo, PortWave } from './Brand.jsx'

export default function Footer() {
  const hasContact = company.mobile || company.emails.length > 0 || company.address.length > 0
  return (
    <footer className="foot-wrap">
      <PortWave className="foot-wave" />
      <motion.div className="foot" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease: [.22, .8, .24, 1] }}>
        <div className="wrap"><p className="band-line">{company.band}</p></div>
        <div className="wrap foot-top">
          <div className="foot-brand">
            <Logo light />
            <p>{serviceLine.join(' / ')}</p>
            <a href="/contact" data-quote className="ulink">Request a free quote <ArrowUpRight size={18} /></a>
          </div>
          <div><h4>Company</h4>{mainNav.map(([p, l]) => <Link key={p} to={p}>{l}</Link>)}</div>
          <div><h4>Services</h4>{groups.map(g => <Link key={g.id} to={`/services#${g.id}`}>{g.title}</Link>)}</div>
          <div><h4>Contact</h4>
            {company.address.length > 0 && <p>{company.address.map((l, i) => <span key={i}>{l}<br /></span>)}</p>}
            {company.mobile && <a href={`tel:${company.mobile.replace(/\s/g, '')}`}>{company.mobile}</a>}
            {company.emails.map(e => <a key={e} href={`mailto:${e}`}>{e}</a>)}
            {!hasContact && <Link to="/contact">Send us a message</Link>}
          </div>
        </div>
        <div className="wrap foot-tag">{company.tagline}</div>
        <div className="wrap foot-base"><span>© {new Date().getFullYear()} {company.full}. All rights reserved.</span><span>{serviceLine.join(' · ')}</span></div>
      </motion.div>
    </footer>
  )
}
