// Quote and contact requests are posted to our own /api/send-lead script (server/lead.mjs, or
// public/api/send-lead.php on PHP hosting), which emails them through Resend. The Resend key and the
// receiving address (LEAD_TO) live in server-side settings, never in the browser code.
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
