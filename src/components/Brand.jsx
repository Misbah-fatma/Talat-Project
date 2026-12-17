// Hyenex Global brand pieces: logo lockup and the letterhead theme graphics
// (top-right swoosh, gold/green wave band, port illustration, emblem watermark).

export function Logo({ light = false, compact = false }) {
  return (
    <span className={`logo${light ? ' light' : ''}${compact ? ' compact' : ''}`}>
      <img src={light ? '/brand/emblem-light.png' : '/brand/emblem.png'} alt="" />
      <i className="logo-rule" />
      <span className="logo-word">
        <b>HYENE<span className="x">X</span></b>
        <em><span>GLOBAL</span></em>
        <small>PRIVATE LIMITED</small>
      </span>
    </span>
  )
}

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="hx-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9a6f2b" /><stop offset=".45" stopColor="#e6c46c" /><stop offset="1" stopColor="#a9792f" />
        </linearGradient>
        <linearGradient id="hx-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a87a30" /><stop offset=".35" stopColor="#e3c46e" /><stop offset=".7" stopColor="#c99b48" /><stop offset="1" stopColor="#f0d68a" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function Swoosh({ className = '' }) {
  return (
    <svg className={`swoosh ${className}`} viewBox="585 0 470 300" aria-hidden="true">
      <path d="M585,0 C790,18 985,110 1055,300 L1055,0 Z" fill="url(#hx-gold)" />
      <path d="M640,0 C835,22 995,105 1055,238 L1055,0 Z" className="pw-fill" />
      <path d="M945,95 C995,125 1030,160 1055,205" stroke="url(#hx-gold)" strokeWidth="3" fill="none" />
    </svg>
  )
}

// Port illustration standing on the gold/green wave. `fill` is the colour below the wave.
export function PortWave({ className = '', ship = true }) {
  return (
    <div className={`portwave ${className}`} aria-hidden="true">
      {ship && <img src="/brand/port.png" alt="" />}
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
        <path d="M0,50 C320,0 760,-4 1100,16 C1260,26 1370,30 1440,28 L1440,110 L0,110 Z" fill="url(#hx-gold-h)" />
        <path d="M0,68 C330,20 760,14 1100,34 C1260,44 1370,48 1440,46 L1440,110 L0,110 Z" className="pw-fill" />
      </svg>
    </div>
  )
}

export const Watermark = ({ className = '' }) => <img className={`watermark ${className}`} src="/brand/emblem.png" alt="" aria-hidden="true" />
