"use client"
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import data from "../../../data/products.json";

interface PageProps {
  params: {
    id: string;
  };
}

const Page = ({ params }: PageProps) => {
  const { id } = params;
  const product = data.products.find((p) => p.slug === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl text-[#1D5F5F] mb-4">Product Not Found</h1>
          <Link href="/collections" className="text-[#D4AF37] hover:underline">
            Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/20 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L48 20L68 24L52 40L56 60L40 52L24 60L28 40L12 24L32 20Z' fill='%231D5F5F'/%3E%3C/svg%3E\")",
            backgroundSize: "200px 200px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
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
          <Link
            href="/collections"
            className="hover:text-[#D4AF37] transition-colors duration-300"
          >
            Collections
          </Link>
          <span className="text-gray-400">/</span>
          <Link
            href={`/collections/${product.collectionId}`}
            className="hover:text-[#D4AF37] transition-colors duration-300"
          >
            {product.category}
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-[#D4AF37] font-medium truncate">{product.name}</span>
        </motion.nav>

        {/* Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-2xl overflow-hidden bg-gray-100 aspect-square shadow-2xl border-4 border-[#D4AF37]/20">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.isFeatured && (
                <div className="absolute top-4 left-4 bg-[#D4AF37] text-[#1D5F5F] px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  ✨ Featured
                </div>
              )}
              {product.originalPrice > product.price && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                  {Math.round(
                    (1 - product.price / product.originalPrice) * 100
                  )}
                  % OFF
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(1).map((img, index) => (
                  <motion.div
                    key={index}
                    className="relative rounded-lg overflow-hidden bg-gray-100 aspect-square cursor-pointer border-2 border-transparent hover:border-[#D4AF37] transition-colors duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} view ${index + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 25vw, 12.5vw"
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Category & Collection */}
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#1D5F5F]/10 text-[#1D5F5F] px-3 py-1 rounded-full text-sm capitalize">
                {product.category}
              </span>
              <span className="bg-[#D4AF37]/20 text-[#1D5F5F] px-3 py-1 rounded-full text-sm">
                {product.gender}&apos;s Wear
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-normal text-[#1D5F5F] leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-4">
              <p className="text-3xl font-bold text-[#1D5F5F]">
                ₹{product.price.toLocaleString()}
              </p>
              {product.originalPrice > product.price && (
                <p className="text-xl text-gray-500 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>

            {/* Material */}
            <div>
              <h3 className="text-sm font-semibold text-[#1D5F5F] mb-2 uppercase tracking-wider">
                Material
              </h3>
              <p className="text-gray-600">{product.material}</p>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-sm font-semibold text-[#1D5F5F] mb-3 uppercase tracking-wider">
                Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-sm font-semibold text-[#1D5F5F] mb-3 uppercase tracking-wider">
                Size
              </h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    className="px-6 py-3 border-2 border-[#1D5F5F] text-[#1D5F5F] rounded-lg hover:bg-[#1D5F5F] hover:text-white transition-all duration-300 font-medium"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-[#1D5F5F] mb-3 uppercase tracking-wider">
                  Color
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <motion.button
                      key={color}
                      className="px-6 py-3 bg-gray-100 text-[#1D5F5F] rounded-lg hover:bg-[#1D5F5F] hover:text-white transition-all duration-300 font-medium"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {color}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <motion.button
                className="flex-1 bg-[#1D5F5F] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#164A54] transition-colors duration-300 shadow-lg flex items-center justify-center gap-3"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Add to Cart
              </motion.button>

              <motion.button
                className="flex-1 bg-[#D4AF37] text-[#1D5F5F] py-4 rounded-lg font-bold text-lg hover:bg-[#C49B2A] transition-colors duration-300 shadow-lg flex items-center justify-center gap-3"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg
                  className="w-6 h-6"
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
                Buy Now
              </motion.button>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#1D5F5F]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-[#1D5F5F]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-600">Premium Quality</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#1D5F5F]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-[#1D5F5F]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-600">Free Shipping</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-[#1D5F5F]/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6 text-[#1D5F5F]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
                <p className="text-sm text-gray-600">Easy Returns</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Page;
