import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa6'
import { portfolioData } from '../data/portfolio'

const Contact = () => {
  const { socials } = portfolioData
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Here you would integrate with EmailJS or Formspree
    // For now, we'll just simulate a delay
    setTimeout(() => {
      alert("Message sent successfully! (Simulated)")
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            <span className="text-[var(--text-accent)]">05. </span>Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-3/5"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-accent)] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-accent)] transition-colors"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-accent)] transition-colors"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full bg-[var(--bg-secondary)] border border-[var(--border-card)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--text-accent)] transition-colors resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-4 rounded-lg bg-gradient-accent text-white font-medium hover:shadow-lg hover:shadow-[var(--accent-gradient-start)]/30 transition-all disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-2/5 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Let's connect and build something amazing</h3>
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
              Whether you have a project in mind, need a mentor, or just want to say hi, my inbox is always open. I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <a href={`mailto:${socials.email}`} className="flex items-center space-x-4 text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors group">
                <div className="p-4 glass-card group-hover:bg-[var(--text-accent)] group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <span className="font-medium">{socials.email}</span>
              </a>

              <div className="pt-8 border-t border-[var(--border-card)]">
                <p className="text-sm text-[var(--text-secondary)] mb-4">Or find me on social media:</p>
                <div className="flex space-x-4">
                  <a href={socials.github} target="_blank" rel="noreferrer" className="p-3 glass-card hover:text-[var(--text-accent)] hover:border-[var(--text-accent)] transition-all">
                    <FaGithub size={24} />
                  </a>
                  <a href={socials.linkedin} target="_blank" rel="noreferrer" className="p-3 glass-card hover:text-[var(--text-accent)] hover:border-[var(--text-accent)] transition-all">
                    <FaLinkedin size={24} />
                  </a>
                  <a href={socials.youtube} target="_blank" rel="noreferrer" className="p-3 glass-card hover:text-red-500 hover:border-red-500 transition-all">
                    <FaYoutube size={24} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
