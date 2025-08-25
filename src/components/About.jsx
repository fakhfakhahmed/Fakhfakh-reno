import React from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Clock, Users, CheckCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const About = () => {
  const { t } = useTranslation()
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    {
      icon: Clock,
      value: t('about.stats.experience.value'),
      label: t('about.stats.experience.label'),
      description: t('about.stats.experience.description')
    },
    {
      icon: Users,
      value: t('about.stats.clients.value'),
      label: t('about.stats.clients.label'),
      description: t('about.stats.clients.description')
    },
    {
      icon: Award,
      value: t('about.stats.quality.value'),
      label: t('about.stats.quality.label'),
      description: t('about.stats.quality.description')
    },
    {
      icon: CheckCircle,
      value: t('about.stats.emergency.value'),
      label: t('about.stats.emergency.label'),
      description: t('about.stats.emergency.description')
    }
  ]

  const qualities = t('about.qualities', { returnObjects: true })

  return (
    <section id="about" ref={ref} className="py-20 bg-gradient-to-b from-black to-gray-900">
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
              {t('about.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              {t('about.subtitle')}
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            
            {/* Left Content - Story */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="glass-effect p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-white mb-6">
                  {t('about.story.title')}
                </h3>
                <div className="space-y-4 text-white/80 leading-relaxed">
                  <p>
                    {t('about.story.paragraph1')}
                  </p>
                  <p>
                    {t('about.story.paragraph2')}
                  </p>
                  <p>
                    {t('about.story.paragraph3')}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Qualities */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <h3 className="text-2xl font-semibold text-white mb-8">
                {t('about.whyChoose')}
              </h3>
              <div className="space-y-4">
                {qualities.map((quality, index) => (
                  <motion.div
                    key={quality}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <CheckCircle className="text-green-400 flex-shrink-0" size={20} />
                    <span className="text-white/80">{quality}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-effect p-6 rounded-xl text-center group hover:bg-white/10 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                    style={{ background: 'linear-gradient(135deg, #ecc16b 0%, #d4a84a 100%)' }}
                  >
                    <IconComponent className="text-white" size={24} />
                  </motion.div>
                  
                  <motion.div
                    initial={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    className="text-3xl font-bold text-white mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  
                  <div className="text-lg font-semibold text-white/90 mb-2">
                    {stat.label}
                  </div>
                  
                  <div className="text-sm text-white/60">
                    {stat.description}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
