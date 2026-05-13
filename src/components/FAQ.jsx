import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const FAQItem = ({ faq, isOpen, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-4"
    >
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between p-5 text-left rounded-xl transition-all duration-300 ${
          isOpen ? 'bg-gradient-accent text-white shadow-lg' : 'glass-card hover:border-[var(--text-accent)] text-[var(--text-primary)]'
        }`}
      >
        <span className="font-semibold text-lg pr-8">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 ${isOpen ? 'text-white' : 'text-[var(--text-accent)]'}`}
        >
          <ChevronDown size={24} />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-5 mt-2 rounded-xl glass-card text-[var(--text-secondary)] leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const FAQ = () => {
  const { faq } = portfolioData
  const [openIndex, setOpenIndex] = useState(0) // First one open by default

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  if (!faq || faq.length === 0) return null

  return (
    <section id="faq" className="py-20 bg-[var(--bg-secondary)]/30">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto"></div>
          <p className="mt-6 text-[var(--text-secondary)]">
            Everything you need to know about my services, courses, and availability.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faq.map((item, index) => (
            <FAQItem 
              key={item.id} 
              faq={item} 
              isOpen={openIndex === index} 
              onClick={() => handleToggle(index)} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
