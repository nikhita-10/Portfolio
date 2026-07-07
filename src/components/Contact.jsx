import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { personal } from '../data/resume'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'

const contactInfo = [
  { icon: <FiMail className="text-primary" />, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { icon: <FiPhone className="text-primary" />, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
  { icon: <FiMapPin className="text-primary" />, label: 'Location', value: personal.location },
  { icon: <FiGithub className="text-primary" />, label: 'GitHub', value: 'github.com/nikhita-k', href: personal.github },
  { icon: <FiLinkedin className="text-primary" />, label: 'LinkedIn', value: 'linkedin.com/in/nikhita-k', href: personal.linkedin },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailto = `mailto:${personal.email}?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <section id="contact" className="section-padding bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-bold text-center mb-2">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-14">Let's work together</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            {contactInfo.map((c, i) => (
              <div key={i} className="glass rounded-xl p-4 flex items-center gap-4">
                <span className="text-xl">{c.icon}</span>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noreferrer" className="font-medium hover:text-primary transition-colors text-sm">
                      {c.value}
                    </a>
                  ) : (
                    <p className="font-medium text-sm">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-5">
              <h3 className="text-xl font-bold">Send a Message</h3>
              <div>
                <label className="text-sm font-medium mb-1 block" htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:border-primary transition-colors text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:border-primary transition-colors text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 border border-white/20 focus:outline-none focus:border-primary transition-colors text-sm resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/80 transition-all hover:scale-[1.02] shadow-lg shadow-primary/30"
              >
                <FiSend /> {sent ? 'Opening email client...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
