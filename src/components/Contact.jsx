import React, { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

const Contact = () => {
  const { t } = useTranslation()
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      })
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: t('contact.info.call.title'),
      value: "+216 98 537 461",
      action: "tel:+21698537461",
      description: t('contact.info.call.description')
    },
    {
      icon: MessageCircle,
      title: t('contact.info.whatsapp.title'),
      value: t('contact.info.whatsapp.value'),
      action: "https://wa.me/21698537461",
      description: t('contact.info.whatsapp.description')
    },
    {
      icon: Mail,
      title: t('contact.info.email.title'),
      value: t('contact.info.email.value'),
      action: "mailto:mondher@example.com",
      description: t('contact.info.email.description')
    },
    {
      icon: MapPin,
      title: t('contact.info.location.title'),
      value: t('contact.info.location.value'),
      action: "#",
      description: t('contact.info.location.description')
    }
  ]

  const services = t('contact.services', { returnObjects: true })

  return (
    <section id="contact" ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black">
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
              {t('contact.title')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              {t('contact.subtitle')}
            </motion.p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="text-2xl font-semibold text-white mb-8">
                {t('contact.startProject')}
              </h3>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <motion.div
                      key={info.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="glass-effect p-6 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                    >
                      <div className="flex items-start space-x-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center"
                        >
                          <IconComponent className="text-white" size={20} />
                        </motion.div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold mb-1">
                            {info.title}
                          </h4>
                          <motion.a
                            href={info.action}
                            target={info.action.startsWith('http') ? '_blank' : undefined}
                            rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                            whileHover={{ scale: 1.05 }}
                            className="text-gradient font-medium text-lg group-hover:text-white transition-colors"
                          >
                            {info.value}
                          </motion.a>
                          <p className="text-white/60 text-sm mt-1">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Quick Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="space-y-4"
              >
                <motion.a
                  href="https://wa.me/21698537461"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="button-primary w-full flex items-center justify-center space-x-2"
                >
                  <MessageCircle size={20} />
                  <span>{t('contact.quickActions.whatsapp')}</span>
                </motion.a>
                
                <motion.a
                  href="tel:+21698537461"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="button-secondary w-full flex items-center justify-center space-x-2"
                >
                  <Phone size={20} />
                  <span>{t('contact.quickActions.call')}</span>
                </motion.a>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
                className="mt-8 glass-effect p-6 rounded-xl"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="text-blue-400" size={20} />
                  <h4 className="text-white font-semibold">{t('contact.businessHours.title')}</h4>
                </div>
                <div className="space-y-2 text-white/80">
                  <div className="flex justify-between">
                    <span>{t('contact.businessHours.weekdays')}</span>
                    <span>{t('contact.businessHours.weekdaysTime')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('contact.businessHours.saturday')}</span>
                    <span>{t('contact.businessHours.saturdayTime')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('contact.businessHours.sunday')}</span>
                    <span>{t('contact.businessHours.sundayTime')}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/20">
                    <span className="text-green-400 font-medium">{t('contact.businessHours.emergency')}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
