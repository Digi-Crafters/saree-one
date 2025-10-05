"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import data from "../../data/collections.json";

const CollectionsPage = () => {
  const collections = data.collections;

  // Sort collections by sortOrder
  const sortedCollections = [...collections].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white relative overflow-hidden">
      {/* Indian Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L65 35L100 35L70 60L85 100L50 75L15 100L30 60L0 35L35 35Z' fill='%231D5F5F'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        ></div>
      </div>
       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Header */}
        <motion.header
          className="flex items-center justify-between py-6 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back to Home */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[#1D5F5F] hover:text-[#D4AF37] transition-colors duration-300"
          >
            <motion.div
              whileHover={{ x: -5 }}
              className="w-10 h-10 bg-[#1D5F5F] group-hover:bg-[#D4AF37] rounded-full flex items-center justify-center transition-colors duration-300"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.div>
            <span className="font-medium text-lg">Back to Home</span>
          </Link>

          {/* Logo/Brand */}
          <motion.div
            className="text-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-16 h-16 bg-[#1D5F5F] rounded-full flex items-center justify-center mx-auto mb-2 border-4 border-[#D4AF37]">
              <span className="text-white text-xl font-bold">ए</span>
            </div>
            <h1 className="text-sm text-[#1D5F5F] font-light">
              Ethnic Elegance
            </h1>
          </motion.div>

          {/* Spacer for balance */}
          <div className="w-32"></div>
        </motion.header>

        {/* Page Header */}
        <motion.div
          className="text-center mb-16 mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Decorative Elements */}
          <div className="flex justify-center items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-8 h-8 border-2 border-[#D4AF37] rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
              </div>
            </motion.div>
            <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>

          <h1 className="text-5xl md:text-7xl font-normal text-[#1D5F5F] mb-6">
            Our <span className="text-[#D4AF37]">Collections</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the rich tapestry of Indian heritage through our carefully
            curated ethnic wear collections
          </p>
        </motion.div>

        {/* Collections Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16"
        >
          {sortedCollections.map((collection) => (
            <motion.div
              key={collection.id}
              variants={itemVariants}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-[#D4AF37]"
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Collection Image */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F] via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                {/* Featured Badge */}
                {collection.featured && (
                  <div className="absolute top-4 left-4 bg-[#D4AF37] text-[#1D5F5F] px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    ⭐ Featured
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 right-4 bg-white/90 text-[#1D5F5F] px-3 py-1 rounded-full text-xs font-medium capitalize">
                  {collection.category}
                </div>

                {/* Indian Pattern Overlay */}
                <div
                  className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF37' fill-opacity='0.4'%3E%3Cpath d='M30 0l5 15 15 5-15 5-5 15-5-15-15-5 15-5z'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                ></div>
              </div>

              {/* Collection Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#1D5F5F] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {collection.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                  {collection.description}
                </p>

                {/* Action Button */}
                <Link href={`/collections/${collection.slug}`}>
                  <motion.button
                    className="w-full py-3 bg-[#1D5F5F] text-white font-medium rounded-lg hover:bg-[#164A54] transition-colors duration-300 flex items-center justify-center gap-2 group/btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Explore
                    <motion.span
                      initial={{ x: 0 }}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      →
                    </motion.span>
                  </motion.button>
                </Link>
              </div>

              {/* Decorative Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-[#1D5F5F] to-[#164A54] rounded-2xl p-8 text-white shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-normal mb-4">
              Can&apos;t Find What You&apos;re Looking For?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Our expert stylists can help you create a custom ensemble perfect
              for your special occasion
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-8 py-3 bg-[#D4AF37] text-[#1D5F5F] font-bold rounded-lg hover:bg-[#C49B2A] transition-colors duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Book Consultation
              </motion.button>
              <motion.button
                className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#1D5F5F] transition-colors duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Contact Us
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="fixed top-1/4 left-4 w-4 h-4 bg-[#D4AF37] rounded-full opacity-20 animate-pulse"></div>
      <div className="fixed top-3/4 right-8 w-6 h-6 bg-[#1D5F5F] rounded-full opacity-30 animate-bounce"></div>
      <div className="fixed bottom-1/3 left-10 w-3 h-3 bg-[#D4AF37] rounded-full opacity-40 animate-ping"></div>
    </div>
  );
};

export default CollectionsPage;
