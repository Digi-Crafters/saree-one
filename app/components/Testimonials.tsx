"use client";
import React from "react";
import data from "../data/testimonials.json";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { motion } from "framer-motion";
import Link from "next/link";

const Testimonials = () => {
  // Prepare testimonials array with required structure for the component
  const testimonials = data.testimonials.map((t) => ({
    quote: t.content,
    name: t.name,
    designation: `${t.occasion} • ${t.location}`,
    src: t.image,
    rating: t.rating,
    title: t.title,
  }));

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/20 to-white relative overflow-hidden" id="testimonials">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0L50 25L75 30L55 50L60 75L40 65L20 75L25 50L5 30L30 25Z' fill='%231D5F5F'/%3E%3C/svg%3E")`,
            backgroundSize: "120px 120px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative Elements */}
            <div className="flex justify-center lg:justify-start items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-[#D4AF37] rounded-full flex items-center justify-center"
              >
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
              </motion.div>
              <div className="w-12 h-1 bg-[#D4AF37] rounded-full"></div>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal text-[#1D5F5F] mb-6 leading-tight">
              Stories of <span className="text-[#D4AF37]">Elegance</span>
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Discover why thousands of customers trust us for their most
              special moments. From weddings to festivals, our ethnic wear
              creates unforgettable memories.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8 max-w-sm mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <motion.p
                  className="text-3xl md:text-4xl font-bold text-[#1D5F5F] mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  500+
                </motion.p>
                <p className="text-gray-600 text-sm">Happy Customers</p>
              </div>
              <div className="text-center lg:text-left">
                <motion.p
                  className="text-3xl md:text-4xl font-bold text-[#D4AF37] mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  4.9★
                </motion.p>
                <p className="text-gray-600 text-sm">Average Rating</p>
              </div>
            </div>

            {/* Trust Badges */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {[
                "Premium Quality",
                "Perfect Fit",
                "Timely Delivery",
                "Easy Returns",
              ].map((badge, index) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border border-gray-100"
                  tabIndex={index}
                >
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                  <span className="text-sm text-gray-700 font-medium">
                    {badge}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link href="/book">
                <button className="bg-[#1D5F5F] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#164A54] transition-colors duration-300 shadow-lg flex items-center gap-3 mx-auto lg:mx-0">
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Book a Consultation
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Content - Testimonials Carousel */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 border-2 border-[#D4AF37]/20">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-semibold text-[#1D5F5F] mb-2">
                  Customer Love
                </h3>
                <p className="text-gray-600">
                  Real stories from our royal customers
                </p>
              </div>
              <AnimatedTestimonials
                testimonials={testimonials}
                autoplay={true}
              />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37] rounded-tr-2xl opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37] rounded-bl-2xl opacity-60"></div>
          </motion.div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-1/4 left-4 w-3 h-3 bg-[#D4AF37] rounded-full opacity-40 animate-pulse"></div>
      <div className="absolute bottom-1/3 right-6 w-4 h-4 bg-[#1D5F5F] rounded-full opacity-30 animate-bounce"></div>
    </section>
  );
};

export default Testimonials;
