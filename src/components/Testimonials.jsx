import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Testimonials = () => {
  const { testimonials } = portfolioData
  const [currentIndex, setCurrentIndex] = useState(0)

  // Auto-carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <section className="py-20 bg-secondary-50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            Client & Student Feedback
          </h2>
          <div className="w-20 h-1 bg-gradient-accent rounded-full mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <Quote className="absolute top-0 left-0 text-[var(--text-accent)] opacity-20 transform -translate-x-1/2 -translate-y-1/2" size={120} />
          
          <div className="glass-card p-8 md:p-12 relative z-10 min-h-[300px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400 mx-1" size={24} />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-[var(--text-primary)] italic mb-8 leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </p>
                
                <div>
                  <h4 className="text-lg font-bold text-gradient">{testimonials[currentIndex].name}</h4>
                  <p className="text-[var(--text-secondary)]">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index ? 'bg-[var(--text-accent)] w-8' : 'bg-[var(--border-card)]'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
