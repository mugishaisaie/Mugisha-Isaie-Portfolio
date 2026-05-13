import React from 'react'
import { motion } from 'framer-motion'
import { Code, GraduationCap, Users } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const iconMap = {
  Code: <Code size={32} />,
  GraduationCap: <GraduationCap size={32} />,
  Users: <Users size={32} />
}

const Services = () => {
  const { services } = portfolioData

  return (
    <section id="services" className="py-20 bg-secondary-30">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            What I Offer
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-accent rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform">
                {iconMap[service.icon]}
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">
                {service.title}
              </h3>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
