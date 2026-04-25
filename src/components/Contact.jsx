import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, MessageCircle, ArrowRight, CheckCircle } from 'lucide-react'

const services = [
  'Solar Installation',
  'Inverter & Backup Power',
  'Electrical Repair',
  'DB Board Replacement',
  'Compliance Certificate (COC)',
  'Maintenance & Support',
  'New Electrical Installation',
  'Other / Not Sure',
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.phone.trim()) e.phone = 'Required'
    if (!form.service) e.service = 'Please select a service'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const text = `Hi Ignatius! I'd like a quote for: *${form.service}*.\n\nMy name is ${form.name}. Please contact me at ${form.phone}.${form.message ? `\n\nAdditional info: ${form.message}` : ''}`
    window.open(`https://wa.me/27676381778?text=${encodeURIComponent(text)}`, '_blank')
    setSubmitted(true)
  }

  const field =
    'w-full bg-charcoal border border-border text-cream placeholder:text-muted font-body text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors'

  return (
    <section id="contact" className="py-24 lg:py-32 bg-charcoal bg-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-px bg-gold" />
            <span className="font-display font-semibold text-xs uppercase tracking-[0.2em] text-gold">
              Get In Touch
            </span>
            <span className="w-8 h-px bg-gold" />
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-7xl uppercase leading-none text-cream">
            Ready to{' '}
            <span className="text-gold">Power Up?</span>
          </h2>
          <p className="text-muted text-lg mt-4 max-w-lg mx-auto">
            Call or WhatsApp Ignatius for a free quote. Serving Berea, Glenwood,
            Hillcrest, Westville &amp; the Greater Durban Area.
          </p>

          {/* Big phone */}
          <a
            href="tel:0677035138"
            className="inline-block font-display font-black text-4xl sm:text-5xl text-gold hover:text-gold-dark transition-colors mt-6"
          >
            067 703 5138
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-card border border-border p-8"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <CheckCircle className="w-14 h-14 text-gold" />
                <h3 className="font-display font-black text-2xl uppercase text-cream">
                  WhatsApp Opened!
                </h3>
                <p className="text-muted text-sm max-w-xs">
                  Your message is pre-filled in WhatsApp. Just hit send and
                  Ignatius will get back to you.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', service: '', message: '' }) }}
                  className="mt-4 font-display font-semibold text-xs uppercase tracking-widest text-gold hover:text-gold-dark transition-colors"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display font-bold text-xl uppercase tracking-wide text-cream mb-6">
                  Request a Free Quote
                </h3>
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        className={field}
                        placeholder="Your Name *"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <input
                        className={field}
                        placeholder="Phone Number *"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <select
                      className={`${field} ${!form.service ? 'text-muted' : 'text-cream'}`}
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                    >
                      <option value="" disabled>Service Required *</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-charcoal text-cream">
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="text-red-400 text-xs mt-1">{errors.service}</p>
                    )}
                  </div>

                  <textarea
                    className={`${field} resize-none`}
                    rows={4}
                    placeholder="Additional details (optional)"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-charcoal font-display font-bold text-sm uppercase tracking-widest py-4 transition-colors group mt-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Assessment Request
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <p className="text-muted text-xs text-center">
                    This opens WhatsApp with your message pre-filled. Free &amp; instant.
                  </p>
                </form>
              </>
            )}
          </motion.div>

          {/* Contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info cards */}
            {[
              {
                icon: Phone,
                label: 'Call or WhatsApp',
                lines: ['067 703 5138', '+27 67 638 1778 (WhatsApp)'],
                href: 'tel:0677035138',
              },
              {
                icon: MapPin,
                label: 'Our Location',
                lines: ['135 Lena Ahrens Rd', 'Glenwood, Durban 4001'],
                href: 'https://maps.google.com/?q=135+Lena+Ahrens+Rd,+Glenwood,+Durban',
              },
              {
                icon: Clock,
                label: 'Business Hours',
                lines: ['Mon – Fri: 8:00am – 4:30pm', 'WhatsApp for after-hours enquiries'],
              },
            ].map(({ icon: Icon, label, lines, href }) => (
              <a
                key={label}
                href={href || undefined}
                target={href?.startsWith('http') ? '_blank' : undefined}
                rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`flex gap-4 p-5 bg-card border border-border ${href ? 'hover:border-gold/40 hover:bg-gold/5 transition-all' : ''}`}
              >
                <Icon className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-display font-semibold text-xs uppercase tracking-widest text-gold mb-1">
                    {label}
                  </p>
                  {lines.map((l) => (
                    <p key={l} className="text-cream text-sm">
                      {l}
                    </p>
                  ))}
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/27676381778"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1aab50] text-white font-display font-bold text-sm uppercase tracking-widest py-4 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Open WhatsApp Now
            </a>

            {/* Google Map */}
            <div className="w-full h-48 overflow-hidden border border-border">
              <iframe
                title="Open Circuit Solar & Electrical location map"
                src="https://maps.google.com/maps?q=135+Lena+Ahrens+Rd,+Glenwood,+Durban+4001,+South+Africa&output=embed&z=15"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(80%) invert(90%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
