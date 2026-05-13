import React from 'react'
import { motion } from 'framer-motion'
import { PlayCircle, Star, Users } from 'lucide-react'

const Teaching = () => {
  return (
    <section id="teaching" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
                <span className="text-[var(--text-accent)]">04. </span>MITECH HUB Academy
              </h2>
              <div className="w-20 h-1 bg-gradient-accent rounded-full"></div>
            </div>
            <a 
              href="https://youtube.com/" 
              target="_blank" 
              rel="noreferrer"
              className="mt-6 md:mt-0 flex items-center space-x-2 text-[var(--text-accent)] hover:text-white hover:bg-[var(--text-accent)] px-6 py-2 rounded-full border border-[var(--text-accent)] transition-colors"
            >
              <PlayCircle size={20} />
              <span>Subscribe on YouTube</span>
            </a>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* YouTube Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5"
          >
            <div className="glass-card p-2 rounded-2xl overflow-hidden aspect-video bg-[var(--bg-secondary)]">
              {/* Replace src with your latest YouTube video embed link */}
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                title="MITECH HUB Tutorial" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="rounded-xl"
              ></iframe>
            </div>
          </motion.div>

          {/* Academy Stats & Courses */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Learn to Code with Me</h3>
            <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
              Join hundreds of students learning full-stack web development, modern frameworks, and production-ready workflows.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="glass-card p-4 text-center">
                <Users size={28} className="mx-auto mb-2 text-[var(--text-accent)]" />
                <h4 className="text-2xl font-bold text-[var(--text-primary)]">500+</h4>
                <p className="text-sm text-[var(--text-secondary)]">Active Students</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Star size={28} className="mx-auto mb-2 text-yellow-400" />
                <h4 className="text-2xl font-bold text-[var(--text-primary)]">4.8/5</h4>
                <p className="text-sm text-[var(--text-secondary)]">Average Rating</p>
              </div>
            </div>

            <div className="glass-card p-6 border-l-4 border-l-[var(--text-accent)]">
              <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">Full-Stack Web Development Course</h4>
              <p className="text-sm text-[var(--text-secondary)] mb-4">From zero to deployment. Learn HTML, CSS, JS, React, and Node.js.</p>
              <a href="#" className="text-[var(--text-accent)] font-medium hover:underline inline-flex items-center">
                Enroll Now <span className="ml-2">→</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Teaching
