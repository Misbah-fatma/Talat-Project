// Email logic for the website's quote / contact forms, sent through Resend (https://resend.com).
// Used by every Node host:
//   Netlify  → netlify/functions/send-lead.mjs     Vercel → api/send-lead.mjs
//   Any Node server / VPS → server/serve.mjs         Local dev (npm run dev) → vite.config.js
// (PHP hosting such as Hostinger / cPanel uses public/api/send-lead.php instead.)
// Settings (environment variables, or the .env file for local dev / server/serve.mjs):
//   RESEND_API_KEY  from resend.com → API Keys (secret: never put it in src/)
//   LEAD_TO         who receives requests; comma-separate for several
//   LEAD_FROM       optional sender, e.g. "Hyenex Global Website <website@hyenexglobal.com>" once the domain
//                   is verified in Resend. Default onboarding@resend.dev, which can only send to your Resend login email.

import { leadEmail } from './email-template.mjs'

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const clean = (v, max = 500) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)

export async function handleLead(req, env = process.env) {
  if (req.method !== 'POST') return json(405, { success: false, message: 'Method not allowed' })
  const key = env.RESEND_API_KEY
  const to = (env.LEAD_TO || '').split(',').map(s => s.trim()).filter(Boolean)
  const from = env.LEAD_FROM || 'Hyenex Global Website <onboarding@resend.dev>'
  if (!key || !to.length) return json(500, { success: false, message: 'Email is not configured' })

  let d
  try { d = await req.json() } catch { return json(400, { success: false, message: 'Bad request' }) }
  if (d._honey) return json(200, { success: true }) // bot filled the hidden field: pretend success, send nothing

  const f = {
    Name: clean(d.name, 120), Phone: clean(d.phone, 40), Email: clean(d.email, 160),
    Service: clean(d.service, 120), Source: clean(d.source, 60),
  }
  const message = String(d.message ?? '').trim().slice(0, 5000)
  if (!f.Name) return json(400, { success: false, message: 'Name is required' })
  if (!f.Phone && !f.Email) return json(400, { success: false, message: 'A phone number or email is required' })
  const replyTo = /^\S+@\S+\.\S+$/.test(f.Email) ? f.Email : undefined

  const { subject, html, text } = leadEmail({ name: f.Name, phone: f.Phone, email: f.Email, service: f.Service, source: f.Source, message })

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: replyTo, subject, text, html }),
      signal: AbortSignal.timeout(15000),
    })
    if (!r.ok) { console.error('send-lead: Resend said', r.status, await r.text()); return json(502, { success: false, message: 'Could not send email' }) }
    return json(200, { success: true })
  } catch (e) {
    console.error('send-lead failed:', e.message)
    return json(502, { success: false, message: 'Could not send email' })
  }
}
