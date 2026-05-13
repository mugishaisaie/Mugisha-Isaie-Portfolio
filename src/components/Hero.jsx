import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa6'
import ParticleBackground from './ParticleBackground'
import { portfolioData } from '../data/portfolio'

const Hero = () => {
  const { name, titles, description, cvLink } = portfolioData.hero
  const { socials } = portfolioData

  const [titleIndex, setTitleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [titles.length])

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <ParticleBackground />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 flex flex-col items-start space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[var(--text-accent)] font-mono mb-2">Hi, my name is</p>
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-2">
              {name}.
            </h1>
            <div className="h-12 md:h-16 flex items-center">
              <h2 className="text-3xl md:text-5xl font-bold text-gradient">
                <motion.span
                  key={titleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {titles[titleIndex]}
                </motion.span>
              </h2>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[var(--text-secondary)] text-lg max-w-lg leading-relaxed"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a href="#contact" className="px-8 py-3 rounded-full bg-gradient-accent text-white font-medium hover:shadow-lg hover:shadow-[var(--accent-gradient-start)]/30 transition-all">
              Hire Me
            </a>
            <a href="#projects" className="px-8 py-3 rounded-full border-2 border-[var(--text-accent)] text-[var(--text-accent)] font-medium hover:bg-[var(--text-accent)] hover:text-white transition-all">
              View Projects
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center space-x-6 pt-8"
          >
            <a href={socials.github} target="_blank" rel="noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">
              <FaGithub size={24} />
            </a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">
              <FaLinkedin size={24} />
            </a>
            <a href={socials.youtube} target="_blank" rel="noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">
              <FaYoutube size={24} />
            </a>
          </motion.div>
        </div>

        {/* Image/Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex justify-center mt-12 md:mt-0"
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full p-2 bg-gradient-accent">
            <div className="w-full h-full rounded-full bg-[var(--bg-primary)] overflow-hidden border-4 border-transparent flex items-center justify-center">
              {/* Fallback avatar if no image is present */}
              <div className="w-full h-full bg-[var(--bg-secondary)] flex items-center justify-center">
                <span className="text-6xl text-[var(--text-secondary)] font-bold">MI</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-[var(--text-secondary)]"
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  )
}

export default Hero
