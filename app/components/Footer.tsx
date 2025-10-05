"use client"
import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-[#1D5F5F] to-[#164A54] relative overflow-hidden">
       
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-[#164A54] text-xl font-bold">ए</span>
              </div>
              <div>
                <h3 className="text-2xl font-normal text-white">Royal Ethnic</h3>
                <p className="text-[#D4AF37] text-sm">Heritage in Every Thread</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Creating timeless ethnic wear that celebrates tradition with contemporary elegance. 
              Your perfect ensemble for every special occasion.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { name: 'Instagram', icon: '📷', url: '#' },
                { name: 'Facebook', icon: '👥', url: '#' },
                { name: 'Pinterest', icon: '📌', url: '#' },
                { name: 'WhatsApp', icon: '💬', url: '#' }
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-[#164A54] transition-all duration-300 backdrop-blur-sm"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Collections</h4>
            <ul className="space-y-3">
              {[
                { name: 'Bridal Wear', href: '/collections/bridal-women' },
                { name: 'Sarees', href: '/collections/sarees' },
                { name: 'Kurtas & Suits', href: '/collections/kurtas-women' },
                { name: 'Men\'s Collection', href: '/collections/kurtas-men' },
                { name: 'Festive Wear', href: '/collections/festive' },
                { name: 'Accessories', href: '/collections/dupattas' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-[#D4AF37] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Care */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Customer Care</h4>
            <ul className="space-y-3">
              {[
                { name: 'Contact Us', href: '/contact' },
                { name: 'Size Guide', href: '/size-guide' },
                { name: 'Shipping Info', href: '/shipping' },
                { name: 'Returns & Exchange', href: '/returns' },
                { name: 'Care Instructions', href: '/care' },
                { name: 'FAQ', href: '/faq' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-[#D4AF37] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-white font-semibold mb-6 text-lg">Get In Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#164A54] text-xs">📍</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Our Boutique</p>
                  <p className="text-gray-300 text-sm">123 Heritage Lane, Fashion District<br />Mumbai, Maharashtra 400001</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#164A54] text-xs">📞</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Call Us</p>
                  <p className="text-gray-300 text-sm">+91 98765 43210<br />Mon-Sun: 10AM - 8PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#164A54] text-xs">✉️</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Email Us</p>
                  <p className="text-gray-300 text-sm">hello@royalethnic.com<br />style@royalethnic.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-400 text-sm text-center md:text-left">
            © {currentYear} Royal Ethnic. All rights reserved. Crafted with ❤️ for traditional elegance.
          </p>
          
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300">
              Sitemap
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 w-3 h-3 bg-[#D4AF37] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute top-10 right-12 w-4 h-4 bg-white/20 rounded-full opacity-30 animate-bounce"></div>
    </footer>
  )
}

export default Footer