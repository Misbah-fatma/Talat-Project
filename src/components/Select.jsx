import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'

// Custom dropdown that always opens below the field (the browser's own <select> on macOS
// opens on top of the field instead). Keyboard: Enter/Space/arrows open, arrows move, Enter picks, Esc closes.
export default function Select({ value, onChange, options, label }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(Math.max(0, options.indexOf(value)))
  const root = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    if (!open) return
    const out = e => { if (!root.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', out)
    return () => document.removeEventListener('mousedown', out)
  }, [open])

  const openList = () => { setActive(Math.max(0, options.indexOf(value))); setOpen(true) }
  const pick = o => { onChange(o); setOpen(false); btn.current?.focus() }

  const onKey = e => {
    if (!open) {
      if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); openList() }
      return
    }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false) }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(options.length - 1, a + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(0, a - 1)) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(options[active]) }
    else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div className={`sel${open ? ' open' : ''}`} ref={root}>
      <button type="button" ref={btn} className="sel-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={label}
        onClick={() => (open ? setOpen(false) : openList())} onKeyDown={onKey}>
        <span>{value}</span><ChevronDown size={18} />
      </button>
      {open && (
        <ul className="sel-list" role="listbox" aria-label={label}>
          {options.map((o, i) => (
            <li key={o} role="option" aria-selected={o === value} className={i === active ? 'on' : ''}
              onMouseEnter={() => setActive(i)} onMouseDown={e => { e.preventDefault(); pick(o) }}>
              <span>{o}</span>{o === value && <Check size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
