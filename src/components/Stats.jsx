import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { portfolioData } from '../data/portfolio'

const Counter = ({ from, to, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(from)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
        
        // Easing function: easeOutExpo
        const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        
        setCount(Math.floor(easeOutExpo * (to - from) + from))
        
        if (progress < 1) {
          window.requestAnimationFrame(step)
        } else {
          // If the target has decimal places (like 4.8), format it correctly at the end
          if (to % 1 !== 0) {
            setCount(to.toFixed(1))
          }
        }
      }
      window.requestAnimationFrame(step)
    }
  }, [from, to, duration, isInView])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

const Stats = () => {
  const { stats } = portfolioData

  return (
    <section className="py-16 bg-gradient-accent relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono">
                <Counter from={0} to={stat.value} suffix={stat.suffix || "+"} />
              </div>
              <p className="text-white/80 font-medium text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
