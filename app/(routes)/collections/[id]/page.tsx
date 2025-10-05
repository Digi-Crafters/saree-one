"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import productsData from "./../../../data/products.json";
import collectionsData from "./../../../data/collections.json";

interface Collection {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  featured: boolean;
  sortOrder: number;
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  collectionId: string;
  category: string;
  gender: string;
  images: string[];
  sizes: string[];
  colors: string[];
  material: string;
  features: string[];
  isFeatured?: boolean;
  isAvailable?: boolean;
  tags?: string[];
}

const Page = () => {
  const params = useParams();
  const id = params.id as string;

  // Find the current collection
  const currentCollection: Collection | undefined =
    collectionsData.collections.find((collection) => collection.id === id);

  // Filter products for this collection
  const collectionProducts: Product[] = productsData.products.filter(
    (product) => product.collectionId === id
  );

  // If collection not found
  if (!currentCollection) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-[#1D5F5F] mb-4">Collection Not Found</h1>
          <Link href="/collections" className="text-[#D4AF37] hover:underline">
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 via-white to-amber-50/10 relative overflow-hidden">
      {/* Royal Pattern Background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60 0L75 25L100 30L80 50L85 75L60 65L35 75L40 50L20 30L45 25Z' fill='%231D5F5F'/%3E%3C/svg%3E")`,
            backgroundSize: "300px 300px",
          }}
        ></div>
      </div>

      {/* Decorative Royal Borders */}
      <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-[#D4AF37] via-[#1D5F5F] to-[#D4AF37] shadow-lg"></div>
      <div className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-[#D4AF37] via-[#1D5F5F] to-[#D4AF37] shadow-lg"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Header */}
        <motion.header
          className="flex flex-col md:flex-row items-center justify-between py-6 mb-8 border-b border-[#1D5F5F]/10 gap-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back to Collections */}
          <Link
            href="/collections"
            className="group flex items-center gap-3 text-[#1D5F5F] hover:text-[#D4AF37] transition-colors duration-300"
          >
            <motion.div
              whileHover={{ x: -5 }}
              className="w-10 h-10 md:w-12 md:h-12 bg-[#1D5F5F] group-hover:bg-[#D4AF37] rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg"
            >
              <svg
                className="w-5 h-5 md:w-6 md:h-6 text-white"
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
            <div className="hidden sm:block">
              <p className="font-light text-sm">Back to</p>
              <p className="font-medium text-base md:text-lg">
                All Collections
              </p>
            </div>
            <span className="sm:hidden font-medium text-base">
              Back to Collections
            </span>
          </Link>

          {/* Collection Title Center */}
          <motion.div
            className="text-center order-first md:order-none"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-[#1D5F5F] to-[#164A54] rounded-full flex items-center justify-center mx-auto mb-2 md:mb-3 border-4 border-[#D4AF37] shadow-2xl">
              <span className="text-white text-xl md:text-2xl font-bold">
                👑
              </span>
            </div>
            <h1 className="text-xs md:text-sm text-[#1D5F5F] font-light uppercase tracking-widest">
              Royal Collection
            </h1>
          </motion.div>

          {/* Collection Count */}
          <motion.div
            className="text-center md:text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-2xl md:text-3xl font-bold text-[#D4AF37]">
              {collectionProducts.length}
            </p>
            <p className="text-sm text-[#1D5F5F] font-light">
              Exclusive Pieces
            </p>
          </motion.div>
        </motion.header>

        {/* Collection Hero Section */}
        <motion.section
          className="relative rounded-3xl overflow-hidden mb-16 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative h-96 md:h-[500px]">
            <Image
              src={currentCollection.image}
              alt={currentCollection.name}
              fill
              className="object-cover"
              priority
            />

            {/* Royal Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1D5F5F]/80 via-[#1D5F5F]/60 to-transparent"></div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-2xl ml-4 md:ml-8 lg:ml-16 text-white px-4">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-normal mb-4 leading-tight">
                    {currentCollection.name}
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-6 leading-relaxed">
                    {currentCollection.description}
                  </p>

                  {/* Collection Stats */}
                  <div className="flex gap-4 sm:gap-6 md:gap-8">
                    <div>
                      <p className="text-xl md:text-2xl font-bold text-[#D4AF37]">
                        {collectionProducts.length}
                      </p>
                      <p className="text-sm md:text-base text-white/80">
                        Designs
                      </p>
                    </div>
                    <div>
                      <p className="text-xl md:text-2xl font-bold text-[#D4AF37]">
                        {collectionProducts.length > 0
                          ? `₹${Math.min(
                              ...collectionProducts.map((p) => p.price)
                            ).toLocaleString()}+`
                          : "Coming Soon"}
                      </p>
                      <p className="text-sm md:text-base text-white/80">
                        Starting Price
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Decorative Royal Elements */}
            <div className="absolute top-8 right-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-2 border-[#D4AF37] rounded-full flex items-center justify-center"
              >
                <div className="w-8 h-8 border border-[#D4AF37] rounded-full"></div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Products Grid */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-20"
        >
          {/* Section Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-4 mb-4">
              <div className="w-12 h-0.5 bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] font-light uppercase tracking-widest text-sm">
                Curated Selection
              </span>
              <div className="w-12 h-0.5 bg-[#D4AF37]"></div>
            </div>
            <h2 className="text-4xl md:text-5xl text-[#1D5F5F] font-normal">
              Exclusive <span className="text-[#D4AF37]">Designs</span>
            </h2>
          </motion.div>

          {/* Products Grid */}
          {collectionProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {collectionProducts.map((product) => (
                <motion.article
                  key={product.id}
                  variants={itemVariants}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-[#D4AF37] relative"
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  {/* Featured Badge */}
                  {product.isFeatured && (
                    <div className="absolute top-3 left-3 z-20 bg-[#D4AF37] text-[#1D5F5F] px-2 py-1 md:px-3 md:py-1 rounded-full text-xs font-bold shadow-lg">
                      ✨ Featured
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F] via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-500"></div>

                    {/* Quick View Button */}
                    <Link href={`/products/${product.slug}`}>
                      <motion.button
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-[#1D5F5F] px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg text-sm md:text-base"
                        whileHover={{ scale: 1.1 }}
                      >
                        Quick View
                      </motion.button>
                    </Link>

                    {/* Price Tag */}
                    <div className="absolute bottom-3 right-3 md:bottom-4 md:right-4 bg-white/95 backdrop-blur-sm rounded-lg px-2 py-1 md:px-3 md:py-2 shadow-lg">
                      <p className="text-[#1D5F5F] font-bold text-sm md:text-lg">
                        ₹{product.price.toLocaleString()}
                      </p>
                      {product.originalPrice &&
                        product.originalPrice > product.price && (
                          <p className="text-gray-500 text-xs md:text-sm line-through">
                            ₹{product.originalPrice.toLocaleString()}
                          </p>
                        )}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 md:p-6">
                    <h3 className="text-lg md:text-xl font-semibold text-[#1D5F5F] mb-2 line-clamp-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Product Features */}
                    {product.features && product.features.length > 0 && (
                      <div className="flex flex-wrap gap-1 md:gap-2 mb-4">
                        {product.features.slice(0, 2).map((feature, idx) => (
                          <span
                            key={idx}
                            className="bg-[#1D5F5F]/10 text-[#1D5F5F] px-2 py-1 rounded text-xs"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <motion.button
                        className="flex-1 bg-[#1D5F5F] text-white py-2 md:py-3 rounded-lg font-semibold hover:bg-[#164A54] transition-colors duration-300 text-sm"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Add to Cart
                      </motion.button>
                      <motion.button
                        className="w-10 md:w-12 bg-[#D4AF37] text-[#1D5F5F] rounded-lg flex items-center justify-center hover:bg-[#C49B2A] transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        ♡
                      </motion.button>
                    </div>
                  </div>

                  {/* Royal Corner Accents */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tl-lg"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tr-lg"></div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-[#1D5F5F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👑</span>
              </div>
              <h3 className="text-2xl text-[#1D5F5F] mb-4">Coming Soon</h3>
              <p className="text-gray-600 max-w-md mx-auto">
                We&apos;re curating exclusive pieces for this collection. Stay
                tuned for royal designs that will captivate your heart.
              </p>
            </div>
          )}
        </motion.section>

        {/* Royal Call-to-Action */}
        <motion.section
          className="bg-gradient-to-br from-[#1D5F5F] via-[#164A54] to-[#1D5F5F] rounded-2xl md:rounded-3xl p-6 md:p-12 text-center text-white shadow-2xl mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="w-16 h-16 md:w-20 md:h-20 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6"
          >
            <span className="text-xl md:text-2xl">👑</span>
          </motion.div>

          <h3 className="text-2xl md:text-3xl lg:text-4xl font-normal mb-3 md:mb-4">
            Experience Royal Treatment
          </h3>
          <p className="text-white/90 text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto px-4">
            Book a personal consultation with our style experts to create your
            perfect ensemble
          </p>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
            <motion.button
              className="px-6 md:px-8 py-3 md:py-4 bg-[#D4AF37] text-[#1D5F5F] font-bold rounded-lg hover:bg-[#C49B2A] transition-colors duration-300 shadow-lg text-sm md:text-base"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Royal Consultation
            </motion.button>
            <motion.button
              className="px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-[#1D5F5F] transition-colors duration-300 text-sm md:text-base"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Style Expert
            </motion.button>
          </div>
        </motion.section>
      </div>

      {/* Floating Royal Elements */}
      <div className="fixed top-1/4 left-6 w-3 h-3 bg-[#D4AF37] rounded-full opacity-60 animate-pulse"></div>
      <div className="fixed bottom-1/3 right-6 w-4 h-4 bg-[#1D5F5F] rounded-full opacity-40 animate-bounce"></div>
    </div>
  );
};

export default Page;
