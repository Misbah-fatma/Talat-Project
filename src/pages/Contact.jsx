import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { ArrowUpRight, Loader2 } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Select from '../components/Select.jsx'
import { Reveal } from '../components/animations.jsx'
import usePageMeta from '../hooks/usePageMeta.js'
import { company, serviceLine } from '../data/site.js'
import { groups } from '../data/services.js'
import { sendLead } from '../lib/sendLead.js'

const services = [...groups.map(g => g.title), 'Other']

export default function Contact() {
  usePageMeta('Contact', 'Request a quote or consultation from Hyenex Global Private Limited.')
  const { register, handleSubmit, formState: { errors }, control } = useForm({ defaultValues: { service: services[0] } })
  const [status, setStatus] = useState('idle')
  const viaEmail = async d => { setStatus('sending'); try { await sendLead(d, 'Contact page'); setStatus('sent') } catch { setStatus('error') } }

  return (
    <>
      <PageHero crumb="Contact" title="Contact Us" sub="Tell us about your shipment and our team will get back to you." />
      <section className="sec beige"><div className="wrap grid12">
        <Reveal className="c-7">
          <form className="form" onSubmit={handleSubmit(viaEmail)} noValidate>
            <input type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" {...register('_honey')} />
            <label>Full name<input {...register('name', { required: 'Please enter your name' })} aria-invalid={!!errors.name} />{errors.name && <em>{errors.name.message}</em>}</label>
            <div className="two">
              <label>Phone<input type="tel" {...register('phone')} /></label>
              <label>Email<input type="email" {...register('email', { required: 'Please enter your email', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} aria-invalid={!!errors.email} />{errors.email && <em>{errors.email.message}</em>}</label>
            </div>
            <div className="lbl"><span>Service required</span><Controller name="service" control={control} render={({ field }) => <Select label="Service required" value={field.value} onChange={field.onChange} options={services} />} /></div>
            <label>Shipment details<textarea rows="5" placeholder="Cargo, origin and destination, timeline…" {...register('message', { required: 'Tell us a little about the shipment' })} aria-invalid={!!errors.message} />{errors.message && <em>{errors.message.message}</em>}</label>
            <div className="form-actions">
              <button className="btn dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? <><Loader2 size={18} className="spin" /> Sending…</> : <>Send message <ArrowUpRight size={18} /></>}</button>
            </div>
            {status === 'sent' && <p className="ok">Thank you — your message has been sent. We will contact you shortly.</p>}
            {status === 'error' && <p className="qm-err" role="alert">We couldn't send your message just now. Please try again{company.emails[0] && <>, or email <a href={`mailto:${company.emails[0]}`}>{company.emails[0]}</a> directly</>}.</p>}
          </form>
        </Reveal>
        <Reveal className="c-4 off-1 details" delay={.1}>
          <h4>Company</h4><p>{company.full}</p>
          {company.address.length > 0 && <><h4>Office</h4><p>{company.address.map((l, i) => <span key={i}>{l}<br /></span>)}</p></>}
          {company.mobile && <><h4>Phone</h4><a href={`tel:${company.mobile.replace(/\s/g, '')}`}>{company.mobile}</a></>}
          {company.emails.length > 0 && <><h4>Email</h4>{company.emails.map(e => <a key={e} href={`mailto:${e}`}>{e}</a>)}</>}
          <h4>We handle</h4><p>{serviceLine.join(' / ')}</p>
          <p className="details-tag">{company.tagline}</p>
        </Reveal>
      </div></section>
    </>
  )
}
