import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { 
  Home, 
  Wrench, 
  Droplets, 
  Zap, 
  Hammer, 
  PaintBucket,
  ArrowRight
} from 'lucide-react'

const Services = () => {
  const { t } = useTranslation()
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      icon: Home,
      title: t('services.items.renovation.title'),
      description: t('services.items.renovation.description'),
      features: t('services.items.renovation.features', { returnObjects: true }),
      color: "from-yellow-400 to-yellow-600"
    },
    {
      icon: Hammer,
      title: t('services.items.restoration.title'),
      description: t('services.items.restoration.description'),
      features: t('services.items.restoration.features', { returnObjects: true }),
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: Wrench,
      title: t('services.items.plumbing.title'),
      description: t('services.items.plumbing.description'),
      features: t('services.items.plumbing.features', { returnObjects: true }),
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Droplets,
      title: t('services.items.water.title'),
      description: t('services.items.water.description'),
      features: t('services.items.water.features', { returnObjects: true }),
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: t('services.items.gas.title'),
      description: t('services.items.gas.description'),
      features: t('services.items.gas.features', { returnObjects: true }),
      color: "from-orange-500 to-yellow-500"
    },
    {
      icon: PaintBucket,
      title: t('services.items.finishing.title'),
      description: t('services.items.finishing.description'),
      features: t('services.items.finishing.features', { returnObjects: true }),
      color: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <section id="services" ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
              {t('services.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              {t('services.subtitle')}
            </motion.p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group"
                >
                  <div className="glass-effect p-8 rounded-2xl h-full hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20">
                    
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl mb-6`}
                    >
                      <IconComponent className="text-white" size={28} />
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-gradient transition-all duration-300">
                      {service.title}
                    </h3>
                    
                    <p className="text-white/70 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.4, delay: (index * 0.1) + (featureIndex * 0.1) }}
                          className="flex items-center text-white/60 text-sm"
                        >
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3" />
                          {feature}
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                      }}
                      className="flex items-center space-x-2 text-white/80 hover:text-white group-hover:text-gradient transition-all duration-300 font-medium"
                    >
                      <span>{t('services.learnMore')}</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.button>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-16"
          >
            <div className="glass-effect p-8 rounded-2xl max-w-4xl mx-auto">
              <h3 className="text-2xl font-semibold text-white mb-4">
                {t('services.cta.title')}
              </h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                {t('services.cta.description')}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="button-primary"
              >
                {t('services.cta.button')}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Services
