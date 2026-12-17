import { Reveal } from './animations.jsx'

// Readable statement paragraph (previously a scroll-fade effect, which left the text faded until scrolled).
export default function ScrubText({ text, className = '' }) {
  return <Reveal as="p" className={`statement ${className}`}>{text}</Reveal>
}
