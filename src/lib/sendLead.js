// Posts a quote / contact request to /api/send-lead (server/lead.mjs), which emails it through Resend.
// The Resend key and the receiving address (LEAD_TO) stay on the server, never in the browser code.
export async function sendLead(d, source = 'Website') {
  if (d._honey) return { ok: true } // bots fill the hidden field — pretend success, send nothing
  const res = await fetch('/api/send-lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: d.name, phone: d.phone, email: d.email, service: d.service, message: d.message, source,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Send failed')
  return { ok: true }
}
