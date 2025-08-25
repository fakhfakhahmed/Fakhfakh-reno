import React, { useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const Gallery = () => {
  const { t } = useTranslation()
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Mock gallery data - in production, replace with actual project images
  const projects = [
    {
      id: 1,
      category: 'renovation',
      title: t('gallery.projects.kitchen.title'),
      before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.kitchen.description')
    },
    {
      id: 2,
      category: 'plumbing',
      title: t('gallery.projects.bathroom.title'),
      before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1560185008-b033106af5c3?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.bathroom.description')
    },
    {
      id: 3,
      category: 'restoration',
      title: t('gallery.projects.historic.title'),
      before: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.historic.description')
    },
    {
      id: 4,
      category: 'renovation',
      title: t('gallery.projects.living.title'),
      before: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.living.description')
    },
    {
      id: 5,
      category: 'plumbing',
      title: t('gallery.projects.master.title'),
      before: "https://images.unsplash.com/photo-1591206369811-4eeb2f03bc95?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.master.description')
    },
    {
      id: 6,
      category: 'restoration',
      title: t('gallery.projects.victorian.title'),
      before: "https://images.unsplash.com/photo-1558618666-fbd6c19c8d39?w=600&h=400&fit=crop&crop=entropy",
      after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop&crop=entropy",
      description: t('gallery.projects.victorian.description')
    }
  ]

  const categories = [
    { key: 'all', label: t('gallery.categories.all') },
    { key: 'renovation', label: t('gallery.categories.renovation') },
    { key: 'plumbing', label: t('gallery.categories.plumbing') },
    { key: 'restoration', label: t('gallery.categories.restoration') }
  ]

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const openLightbox = (project) => {
    setSelectedImage(project)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction) => {
    const currentIndex = filteredProjects.findIndex(project => project.id === selectedImage.id)
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredProjects.length
      : (currentIndex - 1 + filteredProjects.length) % filteredProjects.length
    setSelectedImage(filteredProjects[newIndex])
  }

  return (
    <section id="gallery" ref={ref} className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="section-padding">
        <div className="container-max">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold mb-6"
            >
              {t('gallery.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              {t('gallery.subtitle')}
            </motion.p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.key
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'glass-effect text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Gallery Grid */}
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer"
                  onClick={() => openLightbox(project)}
                >
                  <div className="glass-effect p-4 rounded-2xl hover:bg-white/10 transition-all duration-300">
                    
                    {/* Before/After Images */}
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                      {/* Before Image */}
                      <div className="absolute inset-0">
                        <img
                          src={project.before}
                          alt={`${project.title} - Before`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-red-500/90 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
                          Before
                        </div>
                      </div>

                      {/* After Image with Hover Effect */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        whileHover={{ scale: 1.02 }}
                      >
                        <img
                          src={project.after}
                          alt={`${project.title} - After`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-green-500/90 backdrop-blur-sm text-white px-2 py-1 rounded text-xs font-medium">
                          After
                        </div>
                      </motion.div>

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          whileHover={{ scale: 1, opacity: 1 }}
                          className="bg-white/20 backdrop-blur-sm p-3 rounded-full"
                        >
                          <Maximize2 className="text-white" size={24} />
                        </motion.div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gradient transition-all duration-300">
                        {project.title}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Lightbox Modal */}
          <AnimatePresence>
            {selectedImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={closeLightbox}
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="relative max-w-6xl w-full"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <button
                    onClick={closeLightbox}
                    className="absolute top-4 right-4 z-10 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <X size={24} />
                  </button>

                  {/* Navigation Buttons */}
                  <button
                    onClick={() => navigateImage('prev')}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={() => navigateImage('next')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronRight size={24} />
                  </button>

                  {/* Image Comparison */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                      <img
                        src={selectedImage.before}
                        alt={`${selectedImage.title} - Before`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                        Before
                      </div>
                    </div>
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                      <img
                        src={selectedImage.after}
                        alt={`${selectedImage.title} - After`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                        After
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="mt-6 text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {selectedImage.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {selectedImage.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Gallery
