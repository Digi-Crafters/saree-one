"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1D5F5F] relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Brand Column */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                <span className="text-[#164A54] text-lg sm:text-xl font-bold">
                  ए
                </span>
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-normal text-white">
                  Royal Ethnic
                </h3>
                <p className="text-[#D4AF37] text-xs sm:text-sm">
                  Heritage in Every Thread
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
              Creating timeless ethnic wear that celebrates tradition with
              contemporary elegance. Your perfect ensemble for every special
              occasion.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 sm:gap-4">
              {[
                { name: "Instagram", icon: "📷", url: "#" },
                { name: "Facebook", icon: "👥", url: "#" },
                { name: "Pinterest", icon: "📌", url: "#" },
                { name: "WhatsApp", icon: "💬", url: "#" },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-[#164A54] transition-all duration-300 backdrop-blur-sm"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xs sm:text-sm">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links - Horizontal on mobile */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          ></motion.div>

          {/* Contact Info */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-white font-semibold mb-4 sm:mb-6 text-base sm:text-lg">
              Get In Touch
            </h4>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#164A54] text-xs">📍</span>
                </div>
                <div>
                  <p className="text-white text-xs sm:text-sm font-medium">
                    Our Boutique
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm">
                    123 Heritage Lane
                    <br />
                    Mumbai, 400001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#164A54] text-xs">📞</span>
                </div>
                <div>
                  <p className="text-white text-xs sm:text-sm font-medium">
                    Call Us
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[#164A54] text-xs">✉️</span>
                </div>
                <div>
                  <p className="text-white text-xs sm:text-sm font-medium">
                    Email Us
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm">
                    hello@royalethnic.com
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/10 mt-6 sm:mt-8 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-400 text-xs sm:text-sm text-center md:text-left">
            © {currentYear} Royal Ethnic. All rights reserved. Crafted with ❤️
            for traditional elegance.
          </p>

          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
            <Link
              href="/privacy"
              className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
            >
              Terms
            </Link>
            <Link
              href="/sitemap"
              className="text-gray-400 hover:text-[#D4AF37] transition-colors duration-300"
            >
              Sitemap
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-4 left-4 w-2 h-2 sm:w-3 sm:h-3 bg-[#D4AF37] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute top-4 right-6 w-3 h-3 sm:w-4 sm:h-4 bg-white/20 rounded-full opacity-30 animate-bounce"></div>
    </footer>
  );
};

export default Footer;
