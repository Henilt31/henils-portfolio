import { useState } from 'react'
import Footer from '../components/Footer.jsx'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', botField: '' })
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const onChange = event => {
    const field = event.target.name === 'bot-field' ? 'botField' : event.target.name
    setForm(current => ({ ...current, [field]: event.target.value }))
  }

  const submit = async event => {
    event.preventDefault()
    setBusy(true)
    setStatus('')
    const payload = new FormData()
    payload.append('form-name', 'contact')
    payload.append('name', form.name)
    payload.append('email', form.email)
    payload.append('message', form.message)
    payload.append('bot-field', form.botField)
    try {
      const response = await fetch('/', { method: 'POST', body: payload })
      if (!response.ok) throw new Error('Contact form unavailable')
      setStatus('Thanks — your message has been sent.')
      setForm({ name: '', email: '', message: '', botField: '' })
    } catch {
      const subject = encodeURIComponent(`Portfolio note from ${form.name}`)
      const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)
      setStatus('Opening your email app so you can send the note directly.')
      window.location.href = `mailto:henilthakkar31@gmail.com?subject=${subject}&body=${body}`
    } finally { setBusy(false) }
  }

  return (
    <div className="contact-page page-enter">
      <section className="contact-layout">
        <div className="contact-copy">
          <span className="section-index">A GOOD CONVERSATION CAN START ANYWHERE</span>
          <h1>Have something<br/>interesting in<br/><em>mind?</em></h1>
          <p>I’m open to thoughtful collaborations, internships, and conversations about AI systems and software.</p>
          <a className="contact-email" href="mailto:henilthakkar31@gmail.com">henilthakkar31@gmail.com <span>↗</span></a>
          <div className="contact-social-links"><a href="https://github.com/Henilt31" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/henil-thakkar-54bb3227a" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://henil.lol/" target="_blank" rel="noreferrer">Personal site ↗</a><a href="https://roam-n-ponder.vercel.app/" target="_blank" rel="noreferrer">Roam &amp; Ponder ↗</a><a href="https://x.com/Henil_Thakkar31" target="_blank" rel="noreferrer">X ↗</a></div>
        </div>
        <form className="contact-form" name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={submit}>
          <input type="hidden" name="form-name" value="contact"/><label className="contact-honey">Leave empty<input name="bot-field" value={form.botField} onChange={onChange} tabIndex="-1" autoComplete="off"/></label>
          <label>Your name<input name="name" value={form.name} onChange={onChange} autoComplete="name" required/></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" required/></label>
          <label>Your note<textarea name="message" rows="4" value={form.message} onChange={onChange} required/></label>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send a note'} <span>↗</span></button>
          {status && <p className="contact-status" role="status">{status}</p>}
        </form>
      </section>
      <Footer/>
    </div>
  )
}

