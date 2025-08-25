import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Heart
} from 'lucide-react'

const Footer = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: t('nav.home'), href: '#hero' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.contact'), href: '#contact' }
  ]

  const services = [
    t('services.items.renovation.title'),
    t('services.items.restoration.title'),
    t('services.items.plumbing.title'),
    t('services.items.gas.title'),
    t('services.items.water.title'),
    'Emergency Repairs'
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gradient-to-t from-black to-gray-900 text-white">
      <div className="section-padding py-16">
        <div className="container-max">
          
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="mb-4"
              >
                <img src="/logowithtext.png" alt="Fakhfakh Réno" className="w-48 h-24 object-contain" />
              </motion.div>
              <p className="text-white/70 mb-6 leading-relaxed">
                Your trusted partner for home renovation, plumbing, and restoration services. 
                Transforming houses into dream homes with 20+ years of expertise.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <motion.a
                  href="tel:+21698537461"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors"
                >
                  <Phone size={16} style={{ color: '#ecc16b' }} />
                  <span>+216 98 537 461</span>
                </motion.a>
                
                <motion.a
                  href="mailto:contact@fakhfakhreno.com"
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors"
                >
                  <Mail size={16} style={{ color: '#ecc16b' }} />
                  <span>contact@fakhfakhreno.com</span>
                </motion.a>
                
                <motion.div
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center space-x-3 text-white/80"
                >
                  <MapPin size={16} style={{ color: '#ecc16b' }} />
                  <span>Tunisia</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <motion.button
                      onClick={() => scrollToSection(link.href)}
                      whileHover={{ scale: 1.05, x: 5 }}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.name}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-6">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <motion.div
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="text-white/70 hover:text-white transition-colors cursor-pointer text-sm"
                    >
                      {service}
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold mb-6">Get In Touch</h4>
              <p className="text-white/70 mb-6 text-sm leading-relaxed">
                Ready to start your renovation project? Contact us today for a free consultation.
              </p>
              
              {/* CTA Buttons */}
              <div className="space-y-3 mb-6">
                <motion.a
                  href="https://wa.me/21698537461"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </motion.a>
                
                <motion.button
                  onClick={() => scrollToSection('#contact')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 button-secondary text-sm px-4 py-2"
                >
                  <Mail size={16} />
                  <span>Get Quote</span>
                </motion.button>
              </div>

              {/* Social Links */}
              <div>
                <h5 className="text-sm font-medium text-white/80 mb-3">Follow Us</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => {
                    const IconComponent = social.icon
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
                        aria-label={social.label}
                      >
                        <IconComponent size={18} className="text-white/70 hover:text-white" />
                      </motion.a>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="border-t border-white/10 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <div className="flex items-center space-x-2 text-white/60 text-sm">
                <span>© {currentYear} Mondher Fakhfakh. Made with</span>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart size={16} className="text-red-400 fill-current" />
                </motion.div>
                <span>in Tunisia</span>
              </div>

              {/* Emergency Contact */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-red-600/20 border border-red-600/30 text-red-300 px-4 py-2 rounded-full text-sm"
              >
                <Phone size={14} />
                <span>24/7 Emergency: +216 98 537 461</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
