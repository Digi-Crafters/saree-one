"use client"
import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#1D5F5F] overflow-hidden">
      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFFFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">
          
          {/* Left Content */}
          <motion.div 
            className="text-white z-10 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-normal leading-tight mb-6">
                Embrace Your
                <span className="block text-[#D4AF37] mt-4">Heritage</span>
              </h1>
            </motion.div>

            <motion.p 
              className="text-xl md:text-2xl text-white/90 max-w-xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Discover exquisite ethnic wear that celebrates tradition and elegance. 
              From timeless sarees to stunning bridal collections, find your perfect ensemble.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <motion.button
                className="px-8 py-4 bg-[#D4AF37] text-[#1D5F5F] font-bold text-lg rounded-sm hover:bg-[#C49B2A] transition-all duration-300 shadow-lg w-full sm:w-auto text-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Shop Women&#39;s Collection
              </motion.button>
              
              <motion.button
                className="px-8 py-4 bg-transparent border-2 border-[#D4AF37] text-[#D4AF37] font-bold text-lg rounded-sm hover:bg-[#D4AF37] hover:text-[#1D5F5F] transition-all duration-300 w-full sm:w-auto text-center"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Shop Men&#39;s Collection
              </motion.button>
            </motion.div>

            <motion.div 
              className="grid grid-cols-3 gap-6 pt-8 max-w-md mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {['Sarees', 'Kurtas', 'Bridal Wear'].map((item, index) => (
                <motion.div
                  key={item}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                >
                  <div className="text-[#D4AF37] text-3xl mb-2">•</div>
                  <p className="text-base md:text-lg text-white/80 font-medium">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Image Grid */}
          <motion.div 
            className="relative h-[600px] lg:h-[700px]"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Main Large Image */}
            <motion.div 
              className="absolute top-0 right-0 w-[70%] h-[55%] rounded-lg overflow-hidden shadow-2xl border-[3px] border-[#D4AF37]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.02, rotate: 1 }}
            >
              <Image
                src="https://i.pinimg.com/originals/d3/39/a3/d339a357de6a347667bb98570831edbf.jpg"
                alt="Traditional Saree Collection"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F]/40 to-transparent"></div>
              {/* Decorative Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]"></div>
            </motion.div>

            {/* Secondary Image - Bottom Left */}
            <motion.div 
              className="absolute bottom-20 left-0 w-[55%] h-[40%] rounded-lg overflow-hidden shadow-2xl border-[3px] border-[#D4AF37]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{ scale: 1.02, rotate: -1 }}
            >
              <Image
                src="https://i.pinimg.com/736x/e3/47/53/e34753ebea15af85838686bdefb57170.jpg"
                alt="Bridal Collection"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F]/40 to-transparent"></div>
              {/* Decorative Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]"></div>
            </motion.div>

            {/* Accent Image - Top Left */}
            <motion.div 
              className="absolute top-12 left-[10%] w-[35%] h-[30%] rounded-lg overflow-hidden shadow-2xl border-[3px] border-[#D4AF37]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <Image
                src="https://i.pinimg.com/736x/c3/b6/fb/c3b6fb4bd8501171be464531eb5e485d.jpg"
                alt="Kurta Collection"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F]/40 to-transparent"></div>
              {/* Decorative Corner Accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37]"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37]"></div>
            </motion.div>

            {/* Decorative Golden Accent */}
            <motion.div
              className="absolute -bottom-8 -right-8 w-32 h-32 bg-[#D4AF37] rounded-full opacity-20 blur-3xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.3, 0.2]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="w-6 h-6 text-[#D4AF37]" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}