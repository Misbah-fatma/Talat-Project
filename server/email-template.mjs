// The email the company receives for each website enquiry. Email-safe HTML: tables + inline styles only.
// Keep in step with the PHP copy in public/api/send-lead.php.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const C = { ink: '#2f221b', text: '#4a423f', muted: '#8a7f76', gold: '#b98b3e', line: '#e7e3da', paper: '#f6f5f1', bg: '#efece6' }
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"

export function leadEmail({ name, phone, email, service, source, message }) {
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }) + ' IST'
  const kind = source === 'Contact page' ? 'Contact enquiry' : 'Quote request'
  const tel = phone ? phone.replace(/[^\d+]/g, '') : ''
  const subject = `New ${kind.toLowerCase()}: ${service || 'General enquiry'} — ${name}`

  const row = (label, value) => `<tr>
    <td style="padding:14px 0;border-bottom:1px solid ${C.line};width:130px;vertical-align:top;font:600 12px/1.5 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:${C.muted}">${label}</td>
    <td style="padding:14px 0;border-bottom:1px solid ${C.line};vertical-align:top;font:15px/1.5 ${FONT};color:${C.ink}">${value}</td></tr>`
  const link = (href, text) => `<a href="${href}" style="color:${C.ink};text-decoration:none;border-bottom:1px solid ${C.gold}">${esc(text)}</a>`
  const btn = (href, text, primary) => `<a href="${href}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 22px;border-radius:4px;font:600 14px/1 ${FONT};text-decoration:none;${primary ? `background:${C.ink};color:#ffffff` : `background:#ffffff;color:${C.ink};border:1px solid ${C.ink}`}">${text}</a>`

  const rows = [
    row('Name', esc(name)),
    phone && row('Phone', link(`tel:${tel}`, phone)),
    email && row('Email', link(`mailto:${esc(email)}`, email)),
    row('Service', esc(service || 'Not specified')),
  ].filter(Boolean).join('')

  const buttons = [
    email && btn(`mailto:${esc(email)}?subject=${encodeURIComponent('Re: your enquiry with Hyenex Global')}`, `Reply to ${esc(name.split(' ')[0])}`, true),
    phone && btn(`tel:${tel}`, 'Call now', !email),
  ].filter(Boolean).join('')

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${C.bg}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(`${name} — ${service || 'General enquiry'}${phone ? ' · ' + phone : ''}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg}"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:6px;overflow:hidden;border:1px solid ${C.line}">
  <tr><td style="background:${C.ink};padding:26px 36px">
    <div style="font:800 20px/1 ${FONT};letter-spacing:.14em;color:#ffffff">HYENEX <span style="color:${C.gold}">GLOBAL</span></div>
    <div style="font:500 10px/1 ${FONT};letter-spacing:.3em;color:#bfb3a5;margin-top:7px">PRIVATE LIMITED</div>
  </td></tr>
  <tr><td style="height:3px;background:${C.gold};font-size:0;line-height:0">&nbsp;</td></tr>
  <tr><td style="padding:34px 36px 8px">
    <div style="font:700 11px/1 ${FONT};letter-spacing:.2em;text-transform:uppercase;color:${C.gold}">New ${kind}</div>
    <h1 style="margin:12px 0 6px;font:700 24px/1.3 ${FONT};color:${C.ink}">${esc(name)} is interested in ${esc(service || 'your services')}</h1>
    <div style="font:14px/1.5 ${FONT};color:${C.muted}">Received ${when} via the website ${esc(source === 'Contact page' ? 'contact form' : 'quote form')}</div>
  </td></tr>
  <tr><td style="padding:16px 36px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr>
  ${message ? `<tr><td style="padding:26px 36px 0">
    <div style="font:600 12px/1.5 ${FONT};letter-spacing:.08em;text-transform:uppercase;color:${C.muted};margin-bottom:10px">Shipment details</div>
    <div style="background:${C.paper};border-left:3px solid ${C.gold};padding:16px 18px;font:15px/1.6 ${FONT};color:${C.text};white-space:pre-wrap">${esc(message)}</div>
  </td></tr>` : ''}
  ${buttons ? `<tr><td style="padding:28px 36px 8px">${buttons}</td></tr>` : ''}
  <tr><td style="padding:26px 36px 30px"><div style="border-top:1px solid ${C.line};padding-top:18px;font:12px/1.6 ${FONT};color:${C.muted}">
    Sent automatically from the Hyenex Global website. Replying to this email goes straight to ${email ? esc(email) : 'the sender'}.</div></td></tr>
</table>
<div style="max-width:600px;padding:18px 8px 0;font:12px/1.6 ${FONT};color:${C.muted};text-align:center">Hyenex Global Private Limited · Office No. 35, Ground Floor, NBC Complex, Sector 11, CBD Belapur, Navi Mumbai 400614</div>
</td></tr></table></body></html>`

  const text = [`New ${kind.toLowerCase()} — ${when}`, '', `Name: ${name}`, phone && `Phone: ${phone}`, email && `Email: ${email}`, `Service: ${service || 'Not specified'}`,
    message && `\nShipment details:\n${message}`].filter(Boolean).join('\n')
  return { subject, html, text }
}
