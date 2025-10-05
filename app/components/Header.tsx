'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';


export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen for hash changes to set active link
  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash || '#collections');
    };
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Featured', href: '#featured' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                className={`text-2xl md:text-3xl font-normal transition-colors duration-300 ${
                  isScrolled ? 'text-[#1D5F5F]' : 'text-white'
                }`}
                whileHover={{ color: '#D4AF37' }}
              >
                Heritage
              </motion.div>
              <motion.div
                className="w-2 h-2 rounded-full bg-[#D4AF37]"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => {
              const isActive = activeHash === link.href;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={`text-base font-normal transition-colors duration-300 relative ${
                    isScrolled ? 'text-[#1D5F5F]' : 'text-white'
                  } ${isActive ? 'font-semibold' : ''}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  style={isActive ? {} : {}}
                  whileHover={isActive ? {} : { color: '#D4AF37' }}
                >
                  {link.name}
                  {!isActive && (
                    <motion.span
                      className="absolute -bottom-1 left-0 h-0.5 bg-[#D4AF37]"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Right Side - Book Appointment */}
          <div className="hidden md:flex items-center">
            {/* CTA Button */}
            <Link href="/book">
              <motion.button
                className={`px-6 py-2 rounded-sm font-medium transition-all duration-300 ${
                  isScrolled 
                    ? 'bg-[#D4AF37] text-[#1D5F5F] hover:bg-[#C49B2A]' 
                    : 'bg-[#D4AF37] text-[#1D5F5F] hover:bg-[#C49B2A]'
                }`}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Appointment
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className={`md:hidden transition-colors duration-300 ${
              isScrolled ? 'text-[#1D5F5F]' : 'text-white'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={`md:hidden transition-all duration-300 ${
              isScrolled 
                ? 'bg-white/95 backdrop-blur-md border-t border-gray-200' 
                : 'bg-[#1D5F5F] border-t border-white/10'
            }`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={`block transition-colors duration-300 py-2 ${
                    isScrolled 
                      ? 'text-[#1D5F5F] hover:text-[#D4AF37]' 
                      : 'text-white hover:text-[#D4AF37]'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              
              <div className={`pt-4 ${
                isScrolled ? 'border-t border-gray-200' : 'border-t border-white/10'
              }`}>
                <Link href="/book">
                  <motion.button
                    className="w-full bg-[#D4AF37] text-[#1D5F5F] py-3 rounded-sm font-medium hover:bg-[#C49B2A] transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Book Appointment
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}