import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Building } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const About = () => {
  const { bio, location, education, company } = portfolioData.about

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            <span className="text-[var(--text-accent)]">01. </span>About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/3 flex justify-center"
          >
            <div className="relative group w-full max-w-sm">
              <div className="absolute -inset-2 bg-gradient-accent rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative glass-card p-4 h-full aspect-[4/5] flex items-center justify-center overflow-hidden">
                <span className="text-4xl text-[var(--text-secondary)] font-bold">MI</span>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-2/3 flex flex-col justify-center"
          >
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-8">
              {bio}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-4 glass-card p-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-lg text-[var(--text-accent)]">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">Location</p>
                  <p className="font-medium text-[var(--text-primary)]">{location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 glass-card p-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-lg text-[var(--text-accent)]">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">Education</p>
                  <p className="font-medium text-[var(--text-primary)]">{education}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 glass-card p-4">
                <div className="p-3 bg-[var(--bg-secondary)] rounded-lg text-[var(--text-accent)]">
                  <Building size={24} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-secondary)]">Company</p>
                  <p className="font-medium text-[var(--text-primary)]">{company}</p>
                </div>
              </div>
            </div>

            <a 
              href={portfolioData.hero.cvLink} 
              target="_blank"
              rel="noreferrer"
              className="inline-block px-8 py-3 w-max rounded-full border-2 border-[var(--text-accent)] text-[var(--text-accent)] font-medium hover:bg-[var(--text-accent)] hover:text-white transition-all"
            >
              Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
