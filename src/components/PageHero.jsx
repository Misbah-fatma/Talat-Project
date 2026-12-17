import { Lines, Reveal } from './animations.jsx'
import { Swoosh, Watermark } from './Brand.jsx'

export default function PageHero({ title, sub, crumb }) {
  return (
    <section className="phero">
      <Swoosh />
      <Watermark />
      <div className="wrap">
        <Reveal mount className="eyebrow"><i>HYENEX</i><span>{crumb}</span></Reveal>
        <Lines mount as="h1" text={title} delay={.1} />
        {sub && <Reveal mount delay={.5} as="p" className="lead">{sub}</Reveal>}
      </div>
    </section>
  )
}
