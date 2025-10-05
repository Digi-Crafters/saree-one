"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import collectionsData from "../data/collections.json";
import Link from "next/link";
// Define TypeScript interfaces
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

interface CollectionsData {
  collections: Collection[];
}

interface Category {
  id: string;
  label: string;
}

// Import with type assertion
const data = collectionsData as CollectionsData;

const collections = data.collections;

const categories: Category[] = [
  { id: "all", label: "All Collections" },
  { id: "bridal", label: "Bridal" },
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "accessories", label: "Accessories" },
];

// Define proper TypeScript variants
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
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filteredCollections =
    activeCategory === "all"
      ? collections
      : collections.filter((c) => c.category === activeCategory);

  // Show only first 3 collections on mobile
  const displayCollections = isMobile 
    ? filteredCollections.slice(0, 3) 
    : filteredCollections;

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8" id="collections">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-16 h-1 bg-[#D4AF37] mx-auto"></div>
          </motion.div>

          <h2 className="text-5xl md:text-6xl text-[#1D5F5F] mb-4">
            Our Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated collections that blend tradition with
            contemporary elegance
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-3 rounded-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-[#1D5F5F] text-white"
                  : "bg-gray-100 text-[#1D5F5F] hover:bg-gray-200"
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Collections Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {displayCollections.map((collection) => (
              <motion.div
                key={collection.id}
                variants={itemVariants}
                className="group relative"
                onMouseEnter={() => setHoveredId(collection.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <motion.div
                  className="relative h-[450px] overflow-hidden rounded-sm bg-gray-100"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Image */}

                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D5F5F] via-[#1D5F5F]/60 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500"></div>

                  {/* Featured Badge */}

                  {collection.featured && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="absolute top-4 left-4 bg-[#D4AF37] text-[#1D5F5F] px-4 py-1 text-sm font-medium rounded-sm"
                    >
                      Featured
                    </motion.div>
                  )}
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <Link href={`/collections/${collection.slug}`}>
                      <motion.h3
                        className="text-2xl mb-2 font-normal"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                      >
                        {collection.name}
                      </motion.h3>

                      <motion.p
                        className="text-white/90 text-sm mb-4 line-clamp-2"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: hoveredId === collection.id ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        style={{
                          height: hoveredId === collection.id ? "auto" : "0",
                          overflow: "hidden",
                        }}
                      >
                        {collection.description}
                      </motion.p>

                      <motion.button
                        className="inline-flex items-center gap-2 text-[#D4AF37] font-medium group-hover:gap-3 transition-all duration-300"
                        whileHover={{ x: 5 }}
                      >
                        Explore Collection
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                        </svg>
                      </motion.button>
                    </Link>
                  </div>

                  {/* Decorative Corner */}
                  <motion.div
                    className="absolute top-0 right-0 w-20 h-20"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: hoveredId === collection.id ? 0.2 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-[#D4AF37] rounded-sm"></div>
                  </motion.div>
                </motion.div>

                {/* Bottom Accent Line */}
                <motion.div
                  className="h-1 bg-[#D4AF37] mt-2 rounded-full"
                  initial={{ width: "30%" }}
                  animate={{
                    width: hoveredId === collection.id ? "100%" : "30%",
                  }}
                  transition={{ duration: 0.4 }}
                ></motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/collections">
            <motion.button
              className="px-12 py-4 bg-[#1D5F5F] text-white font-medium rounded-sm hover:bg-[#164B4B] transition-all duration-300 shadow-lg"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View All Collections
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}