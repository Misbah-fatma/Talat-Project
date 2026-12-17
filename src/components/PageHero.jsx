import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Lines, Reveal } from './animations.jsx'
import { Swoosh } from './Brand.jsx'

export default function PageHero({ title, sub, crumb }) {
  return (
    <section className="phero">
      <Swoosh />
      <div className="wrap">
        <Reveal mount as="nav" className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>{crumb}</span></Reveal>
        <Lines mount as="h1" text={title} delay={.1} />
        {sub && <Reveal mount delay={.5} as="p" className="lead">{sub}</Reveal>}
      </div>
    </section>
  )
}
