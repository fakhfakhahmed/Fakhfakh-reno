import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const BeforeAfterSlider = () => {
  const { t } = useTranslation()
  const [isHovered, setIsHovered] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(0)

  // Mock image URLs - in production, replace with actual before/after images
  const beforeImage = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&crop=entropy" // Old kitchen before renovation
  const afterImage = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop&crop=entropy" // Modern kitchen after renovation

  // Automatic animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSliderPosition(prev => {
        if (prev >= 100) return 0 // Reset to start
        return prev + 1 // Gradually reveal the after image
      })
    }, 50) // Update every 50ms for smooth animation

    return () => clearInterval(interval)
  }, [])

  const clipPath = `inset(0 ${100 - sliderPosition}% 0 0)`

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Container with rounded corners and shadow */}
      <motion.div
        className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-gray-900"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Before Image (Background) */}
        <div className="absolute inset-0">
          <img
            src={beforeImage}
            alt={`${t('hero.sliderDescription')} - ${t('hero.before')}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          
          {/* Before Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 left-4 bg-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium"
          >
            {t('hero.before')}
          </motion.div>
        </div>

        {/* After Image (Foreground with clip-path) */}
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: clipPath }}
        >
          <img
            src={afterImage}
            alt={`${t('hero.sliderDescription')} - ${t('hero.after')}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent" />
          
          {/* After Label */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-4 right-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium"
          >
            {t('hero.after')}
          </motion.div>
        </motion.div>


      </motion.div>

      {/* Bottom description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-6 text-center"
      >
        <h3 className="text-xl font-semibold text-white mb-2">{t('hero.sliderDescription')}</h3>
        <p className="text-white/60">
          {t('hero.sliderSubtext')}
        </p>
      </motion.div>
    </div>
  )
}

export default BeforeAfterSlider
