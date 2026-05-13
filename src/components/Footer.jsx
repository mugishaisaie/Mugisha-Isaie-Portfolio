import React from 'react'
import { ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-secondary-80 border-t border-[var(--border-card)] py-8 relative">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-4 md:mb-0">
          <p className="text-[var(--text-secondary)] text-sm">
            © {new Date().getFullYear()} Mugisha Isaie. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="#about" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">About</a>
          <a href="#projects" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">Projects</a>
          <a href="#teaching" className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-accent)] transition-colors">Academy</a>
        </div>

      </div>

      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 p-3 bg-gradient-accent text-white rounded-full shadow-lg hover:-translate-y-2 transition-transform"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}

export default Footer
