import { Eyebrow, Lines, Reveal } from '../components/animations.jsx'
import { vision, mission } from '../data/site.js'

export default function VisionMission({ n, m }) {
  return (
    <section className="sec beige">
      <div className="wrap vm-grid">
        <Reveal className="vision-card">
          <Eyebrow n={n} light>Our vision</Eyebrow>
          <p>{vision}</p>
          <img src="/brand/emblem-light.png" alt="" aria-hidden="true" />
        </Reveal>
        <div>
          <Eyebrow n={m}>What drives us</Eyebrow>
          <Lines text="Our mission" className="h-l" />
          <ol className="mission">{mission.map((t, i) => <Reveal as="li" key={i} delay={i * .05}><small>{String(i + 1).padStart(2, '0')}</small><p>{t}</p></Reveal>)}</ol>
        </div>
      </div>
    </section>
  )
}
