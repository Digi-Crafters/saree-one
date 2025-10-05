"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import productsData from "../../data/products.json";

// Define proper TypeScript interfaces
interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number;
  currency: string;
  collectionId: string;
  category: string;
  gender: string;
  images: string[];
  sizes: string[];
  colors: string[];
  material: string;
  features: string[];
  inStock: boolean;
  isFeatured: boolean;
  tags: string[];
}

interface ProductsData {
  products: Product[];
}

// Type assertion for the imported data
const products = (productsData as ProductsData).products;

// Define proper TypeScript variants that match Framer Motion's Variants type
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 to-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb Navigation */}
        <motion.nav 
          className="flex items-center gap-4 py-6 mb-8 text-sm text-[#1D5F5F]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/"
            className="hover:text-[#D4AF37] transition-colors duration-300 flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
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
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-[#D4AF37] font-medium">All Products</span>
        </motion.nav>

        {/* Page Header */}
        <motion.h1
          className="text-4xl md:text-5xl text-center font-bold mb-8 text-[#1D5F5F]"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Explore Our Products
        </motion.h1>

        {/* Products Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              custom={i}
              className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl border-2 border-[#1D5F5F]/10 hover:border-[#D4AF37]/30 transition-all duration-300 group"
            >
              <Link href={`/products/${product.slug}`} className="block p-4">
                <div className="relative h-64 rounded-xl overflow-hidden bg-gray-100">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    priority={i < 4}
                  />
                  {product.isFeatured && (
                    <span className="absolute top-4 left-4 bg-[#D4AF37] text-[#1D5F5F] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ✨ Featured
                    </span>
                  )}
                  {product.originalPrice > product.price && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>
                <div className="mt-4">
                  <h2 className="text-xl font-medium text-[#1D5F5F] truncate">
                    {product.name}
                  </h2>
                  <div className="mt-1 flex items-center gap-3">
                    <span className="text-lg font-bold text-[#1D5F5F]">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="bg-[#1D5F5F]/10 text-[#1D5F5F] px-3 py-1 rounded-full text-xs capitalize">
                      {product.category}
                    </span>
                    <span className="bg-[#D4AF37]/20 text-[#1D5F5F] px-3 py-1 rounded-full text-xs">
                      {product.gender}&apos;s Wear
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mt-2 line-clamp-2">{product.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Page;