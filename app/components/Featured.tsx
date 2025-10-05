"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { easeInOut, motion } from "framer-motion";
import productsData from "../data/products.json";

const Featured = () => {
  // Get featured products (first 4 featured products or first 4 if none featured)
  const featuredProducts = productsData.products
    .filter((product) => product.isFeatured)
    .slice(0, 4)
    .concat(
      productsData.products
        .filter((product) => !product.isFeatured)
        .slice(
          0,
          4 -
            productsData.products.filter((product) => product.isFeatured).length
        )
    )
    .slice(0, 4);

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
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: easeInOut,
      },
    },
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50/30 relative overflow-hidden" id="featured">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L65 35L100 35L70 60L85 100L50 75L15 100L30 60L0 35L35 35Z' fill='%231D5F5F'/%3E%3C/svg%3E")`,
            backgroundSize: "150px 150px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative Elements */}
          <div className="flex justify-center items-center gap-6 mb-6">
            <div className="w-16 h-1 bg-[#D4AF37] rounded-full"></div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center"
            >
              <div className="w-3 h-3 bg-[#D4AF37] rounded-full"></div>
            </motion.div>
            <div className="w-16 h-1 bg-[#D4AF37] rounded-full"></div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#1D5F5F] mb-6">
            Royal <span className="text-[#D4AF37]">Favorites</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Handpicked masterpieces loved by our royal customers. Experience the
            elegance that defines tradition.
          </p>
        </motion.div>

        {/* Featured Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {featuredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border-2 border-transparent hover:border-[#D4AF37]"
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Link href={`/products/${product.slug}`}>
                {/* Product Image */}
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>{" "}
                  {/* Discount Badge */}
                  {product.originalPrice > product.price && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {Math.round(
                        (1 - product.price / product.originalPrice) * 100
                      )}
                      % OFF
                    </div>
                  )}
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="bg-[#D4AF37] text-[#1D5F5F] px-6 py-3 rounded-full font-semibold shadow-lg"
                    >
                      Quick View
                    </motion.div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1D5F5F] mb-3 group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-2">
                    {product.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl font-bold text-[#1D5F5F]">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-lg text-gray-500 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Category & Gender */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="bg-[#1D5F5F]/10 text-[#1D5F5F] px-3 py-1 rounded-full text-xs capitalize">
                      {product.category}
                    </span>
                    <span className="bg-[#D4AF37]/20 text-[#1D5F5F] px-3 py-1 rounded-full text-xs">
                      {product.gender}&apos;s
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>

                  {/* Features Preview */}
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 2).map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Royal Corner Accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-gradient-to-r from-[#1D5F5F] to-[#164A54] rounded-2xl p-8 text-white shadow-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-normal mb-4">
              Discover More Royal Treasures
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Explore our complete collection of exquisite ethnic wear, from
              traditional classics to contemporary masterpieces.
            </p>
            <Link href="/products">
              <motion.button
                className="px-8 py-4 bg-[#D4AF37] text-[#1D5F5F] font-bold rounded-lg hover:bg-[#C49B2A] transition-colors duration-300 shadow-lg"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                View All Products
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 -left-4 w-8 h-8 bg-[#D4AF37] rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-1/3 -right-4 w-6 h-6 bg-[#1D5F5F] rounded-full opacity-30 animate-bounce"></div>
    </section>
  );
};

export default Featured;
