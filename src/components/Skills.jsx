import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

const categories = ['All', 'Frontend', 'Backend', 'Languages']

const Skills = () => {
  const { skills } = portfolioData
  const [activeTab, setActiveTab] = useState('All')

  const filteredSkills = activeTab === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === activeTab)

  return (
    <section id="skills" className="py-20 bg-secondary-50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            <span className="text-[var(--text-accent)]">02. </span>Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto"></div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded-full transition-all ${
                activeTab === cat 
                ? 'bg-gradient-accent text-white shadow-lg' 
                : 'glass-card text-[var(--text-primary)] hover:border-[var(--text-accent)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex justify-between mb-4">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{skill.name}</h3>
                <span className="text-[var(--text-accent)] font-mono">{skill.level}%</span>
              </div>
              <div className="w-full h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1), type: 'spring' }}
                  className="h-full bg-gradient-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
