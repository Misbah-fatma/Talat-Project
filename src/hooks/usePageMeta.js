import { useEffect } from 'react'
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | Hyenex Global Private Limited` : 'Hyenex Global Private Limited | Ocean Freight, Containers, Vessels, Ports'
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    if (description) m.content = description
  }, [title, description])
}
