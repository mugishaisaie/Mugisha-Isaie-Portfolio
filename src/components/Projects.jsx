import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, ArrowRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { portfolioData } from '../data/portfolio'

const projectCategories = ['All', 'Web Apps', 'Websites', 'Templates']

const Projects = () => {
  const { projects } = portfolioData
  const [activeTab, setActiveTab] = useState('All')
  const [visibleCount, setVisibleCount] = useState(3)
  const [selectedProject, setSelectedProject] = useState(null)

  // Reset visible count when changing tabs
  useEffect(() => {
    setVisibleCount(3)
  }, [activeTab])

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(project => project.category === activeTab)

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const hasMore = visibleCount < filteredProjects.length

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 3)
  }

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

  return (
    <section id="projects" className="py-20">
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
                <span className="text-[var(--text-accent)]">03. </span>Featured Projects
              </h2>
              <div className="w-20 h-1 bg-gradient-accent rounded-full"></div>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-4 mt-6 md:mt-0">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`text-sm font-medium transition-colors ${
                    activeTab === cat 
                    ? 'text-[var(--text-accent)]' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {visibleProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card overflow-hidden group flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedProject(project)}>
                  <div className="absolute inset-0 bg-secondary-50 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-300 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-20 bg-gradient-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 bg-primary-80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center space-x-4">
                    <button className="px-6 py-2 rounded-full border-2 border-white text-white font-medium hover:bg-white hover:text-[var(--text-accent)] transition-colors">
                      View Details
                    </button>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--text-accent)] transition-colors cursor-pointer" onClick={() => setSelectedProject(project)}>
                    {project.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-mono text-[var(--text-accent)] bg-[var(--bg-secondary)] px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="mt-auto flex items-center text-sm font-medium text-[var(--text-accent)] hover:text-white transition-colors group/btn"
                  >
                    Read More <ArrowRight size={16} className="ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {/* Load More */}
        {hasMore && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 text-center"
          >
            <button 
              onClick={handleLoadMore}
              className="px-8 py-3 rounded-full border-2 border-[var(--border-card)] text-[var(--text-primary)] font-medium hover:border-[var(--text-accent)] hover:text-[var(--text-accent)] transition-all"
            >
              Load More Projects
            </button>
          </motion.div>
        )}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[var(--bg-primary)] border border-[var(--border-card)] rounded-2xl shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white rounded-full hover:bg-[var(--text-accent)] transition-colors backdrop-blur-md"
              >
                <X size={24} />
              </button>

              <div className="w-full h-64 md:h-80 relative">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
              </div>

              <div className="p-6 md:p-10 -mt-20 relative z-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.category && (
                    <span className="text-xs font-bold uppercase tracking-wider text-white bg-gradient-accent px-3 py-1 rounded-full">
                      {selectedProject.category}
                    </span>
                  )}
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                  {selectedProject.title}
                </h3>
                
                <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
                  {selectedProject.longDescription || selectedProject.description}
                </p>

                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-[var(--text-primary)] mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="text-sm font-mono text-[var(--text-accent)] bg-[var(--bg-secondary)] border border-[var(--border-card)] px-3 py-2 rounded-lg">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-6 border-t border-[var(--border-card)]">
                  <a 
                    href={selectedProject.liveUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center px-6 py-3 rounded-xl bg-gradient-accent text-white font-medium hover:shadow-lg hover:shadow-[var(--accent-gradient-start)]/30 transition-all"
                  >
                    <ExternalLink size={20} className="mr-2" /> View Live Project
                  </a>
                  <a 
                    href={selectedProject.githubUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center px-6 py-3 rounded-xl border-2 border-[var(--border-card)] text-[var(--text-primary)] font-medium hover:border-[var(--text-accent)] hover:text-[var(--text-accent)] transition-all"
                  >
                    <FaGithub size={20} className="mr-2" /> View Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
