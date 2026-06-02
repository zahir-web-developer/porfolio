import { useState } from 'react'

const contactLinks = [
  {
    icon: '/mail.png',
    label: 'Email',
    value: 'muhammadzahirassajjad@gmail.com',
    href: 'mailto:muhammadzahirassajjad@gmail.com',
  },
  {
    icon: '/icon-whatsapp.png',
    label: 'Phone / WhatsApp',
    value: '+62 85283053900',
    href: 'https://wa.me/6285283053900',
  },
  {
    icon: '/icon-github.png',
    label: 'GitHub',
    value: 'github.com/zahir-web-developer',
    href: 'https://github.com/zahir-web-developer',
  },
  {
    icon: '/icon-linkedin.png',
    label: 'LinkedIn',
    value: 'muhammad-zahir-as-sajjad',
    href: 'https://linkedin.com/in/muhammad-zahir-as-sajjad-a90443380',
  },
  {
    icon: '/locati.png',
    label: 'Location',
    value: 'Bekasi, Indonesia',
    href: 'https://maps.google.com/?q=Bekasi,Indonesia',
  },
]

const WEB3FORMS_ACCESS_KEY = '5cafa80a-2036-4775-b0b6-5d238236608a' // Replace with your key from web3forms.com to receive emails directly

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitType, setSubmitType] = useState('mailto') // 'web3forms' or 'mailto'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { name, email, subject, message } = form

    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== 'YOUR_ACCESS_KEY_HERE') {
      setIsSubmitting(true)
      setSubmitType('web3forms')
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name,
            email,
            subject: subject || 'Portfolio Contact Submission',
            message,
          })
        })
        const result = await response.json()
        if (result.success) {
          setSubmitted(true)
          setForm({ name: '', email: '', subject: '', message: '' })
        } else {
          alert('Failed to send message via form. Opening email client instead...')
          triggerMailtoFallback(name, email, subject, message)
        }
      } catch (error) {
        console.error(error)
        alert('Failed to send message via form. Opening email client instead...')
        triggerMailtoFallback(name, email, subject, message)
      } finally {
        setIsSubmitting(false)
        setTimeout(() => setSubmitted(false), 5000)
      }
    } else {
      triggerMailtoFallback(name, email, subject, message)
    }
  }

  const triggerMailtoFallback = (name, email, subject, message) => {
    setSubmitType('mailto')
    const mailtoLink = `mailto:muhammadzahirassajjad@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(
      `Hi Zahir,\n\nName: ${name}\nEmail: ${email}\n\n${message}`
    )}`
    window.open(mailtoLink, '_blank')
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-label">Contact</div>
        <h2 className="section-title">Let&apos;s <span>Connect</span></h2>
        <p className="section-subtitle">
          Have a project in mind or just want to say hello? I&apos;d love to hear from you!
        </p>

        <div className="contact-grid">
          {/* Left: Links */}
          <div className="contact-info">
            <p className="contact-intro">
              I&apos;m always open to new opportunities, collaborations, and interesting conversations.
              Whether you need a frontend developer, UI/UX designer, or IT trainer — feel free to reach out!
            </p>

            <div className="contact-links">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="contact-link"
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <div className="contact-link-icon">
                    {link.icon.startsWith('/') ? (
                      <img src={link.icon} alt={link.label} style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
                    ) : link.icon}
                  </div>
                  <div>
                    <div className="contact-link-label">{link.label}</div>
                    <div className="contact-link-value">{link.value}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.9rem' }}>→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="glass-card contact-form-card">
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  placeholder="Tell me about your project, idea, or just say hi..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary form-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {submitted && (
                <div className="form-success">
                  {submitType === 'web3forms'
                    ? '✅ Message sent successfully! I will get back to you soon.'
                    : '✅ Opening your email client...'}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
