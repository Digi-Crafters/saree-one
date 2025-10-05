"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/30 via-white to-amber-50/20 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L65 35L100 35L70 60L85 100L50 75L15 100L30 60L0 35L35 35Z' fill='%231D5F5F'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        ></div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-[#D4AF37] rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-1/3 right-12 w-6 h-6 bg-[#1D5F5F] rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute bottom-1/4 left-20 w-3 h-3 bg-[#D4AF37] rounded-full opacity-40 animate-ping"></div>

      <div className="text-center max-w-2xl mx-auto relative z-10">
        {/* Decorative Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center"
            >
              <div className="w-3 h-3 bg-[#D4AF37] rounded-full"></div>
            </motion.div>
            <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>

          {/* 404 Number */}
          <motion.h1
            className="text-8xl sm:text-9xl font-bold text-[#1D5F5F] mb-4 leading-none"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.2,
            }}
          >
            404
          </motion.h1>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D5F5F] mb-4">
            Page Not Found
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
            Oops! The page you&#39;re looking for seems to have wandered off
            like a lost decorative thread. Let&#39;s get you back to our
            beautiful collections.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/" className="w-full sm:w-auto">
              <motion.button
                className="w-full sm:w-auto bg-[#1D5F5F] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#164A54] transition-all duration-300 shadow-lg flex items-center justify-center gap-3"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                Back to Home
              </motion.button>
            </Link>

            <Link href="/collections" className="w-full sm:w-auto">
              <motion.button
                className="w-full sm:w-auto bg-transparent border-2 border-[#1D5F5F] text-[#1D5F5F] px-8 py-4 rounded-lg font-semibold hover:bg-[#1D5F5F] hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                Explore Collections
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Bottom Decorative Element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-12"
        >
          <div className="flex justify-center items-center gap-4">
            <div className="w-8 h-1 bg-[#D4AF37] rounded-full"></div>
            <span className="text-[#1D5F5F] text-sm">Royal Ethnic Wear</span>
            <div className="w-8 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
