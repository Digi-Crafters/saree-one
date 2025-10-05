"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const BookingPage = () => {
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isBookingConfirmed, setIsBookingConfirmed] = useState(false);

  const services = [
    {
      id: "bridal-consultation",
      name: "Bridal Consultation",
      description: "Complete wedding ensemble planning",
      duration: "2 hours",
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&h=400&fit=crop",
    },
    {
      id: "personal-styling",
      name: "Personal Styling",
      description: "Custom ethnic wear styling session",
      duration: "1.5 hours",
      price: "₹1,999",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=400&fit=crop",
    },
    {
      id: "occasion-wear",
      name: "Occasion Wear",
      description: "Festival & special event styling",
      duration: "1 hour",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&h=400&fit=crop",
    },
  ];

  const timeSlots = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookingConfirmed(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex justify-between items-center py-4 w-full">
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-12 h-12 bg-[#1D5F5F] rounded-full flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300 flex-shrink-0"
              >
                <span className="text-white text-lg font-bold">ए</span>
              </motion.div>
              <div className="min-w-0">
                <h1 className="text-xl font-semibold text-[#1D5F5F] truncate">
                  Royal Ethnic
                </h1>
                <p className="text-sm text-gray-600 truncate">Book Your Consultation</p>
              </div>
            </Link>

            <Link href="/" className="flex-shrink-0">
              <motion.button
                className="px-4 py-2 border-2 border-[#1D5F5F] text-[#1D5F5F] rounded-lg hover:bg-[#1D5F5F] hover:text-white transition-all duration-300 font-medium text-sm sm:text-base whitespace-nowrap"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to Home
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-r from-[#1D5F5F] to-[#164A54] text-white overflow-hidden w-full">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-normal mb-4 sm:mb-6 leading-tight px-2">
              Book Your <span className="text-[#D4AF37]">Royal</span> Experience
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              Let our style experts create your perfect ethnic look. From bridal
              consultations to festive styling, we&#39;re here to make you
              shine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-12 sm:py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start w-full">
            {/* Services Selection */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-[#1D5F5F] mb-6 sm:mb-8">
                Choose Your <span className="text-[#D4AF37]">Service</span>
              </h2>

              <div className="space-y-4 sm:space-y-6 w-full">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`relative rounded-2xl overflow-hidden shadow-lg cursor-pointer border-2 transition-all duration-300 w-full ${
                      selectedService === service.id
                        ? "border-[#D4AF37] scale-[1.02]"
                        : "border-transparent hover:border-[#D4AF37]/50"
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 sm:p-6 w-full">
                      <div className="col-span-1">
                        <div className="relative h-20 sm:h-24 rounded-lg overflow-hidden">
                          <Image
                            src={service.image}
                            alt={service.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 80px, 100px"
                          />
                        </div>
                      </div>
                      <div className="col-span-2 min-w-0">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#1D5F5F] mb-1 sm:mb-2 truncate">
                          {service.name}
                        </h3>
                        <p className="text-gray-600 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">
                          {service.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className="text-[#D4AF37] font-semibold text-sm sm:text-base">
                            {service.price}
                          </span>
                          <span className="text-gray-500 text-xs sm:text-sm">
                            {service.duration}
                          </span>
                        </div>
                      </div>
                    </div>

                    {selectedService === service.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 sm:top-4 right-3 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 bg-[#D4AF37] rounded-full flex items-center justify-center"
                      >
                        <svg
                          className="w-2 h-2 sm:w-3 sm:h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 sticky top-20 sm:top-24 w-full"
            >
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1D5F5F] mb-2 text-center">
                Schedule Your Session
              </h3>
              <p className="text-gray-600 text-center mb-6 sm:mb-8 text-sm sm:text-base">
                Let&#39;s create your perfect look together
              </p>

              <form onSubmit={handleBookingSubmit} className="space-y-4 sm:space-y-6 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                      placeholder="Your first name"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    />
                  </div>
                  <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      required
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="w-full">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300 resize-none text-sm sm:text-base"
                    placeholder="Tell us about your occasion, style preferences, or any specific requirements..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={!selectedService}
                  className={`w-full py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 flex items-center justify-center gap-2 sm:gap-3 ${
                    selectedService
                      ? "bg-[#1D5F5F] text-white hover:bg-[#164A54] shadow-lg"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  whileHover={selectedService ? { scale: 1.02, y: -2 } : {}}
                  whileTap={selectedService ? { scale: 0.98 } : {}}
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5"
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
                  Confirm Booking
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <AnimatePresence>
        {isBookingConfirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-hidden"
            onClick={() => setIsBookingConfirmed(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full mx-auto text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6"
              >
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-green-500"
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
              </motion.div>

              <h3 className="text-xl sm:text-2xl font-semibold text-[#1D5F5F] mb-3 sm:mb-4">
                Booking Confirmed!
              </h3>

              <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                Thank you for booking your style consultation! Our expert will
                contact you within 2 hours to confirm your session details.
              </p>

              <div className="space-y-2 sm:space-y-3">
                <motion.button
                  onClick={() => setIsBookingConfirmed(false)}
                  className="w-full bg-[#D4AF37] text-[#1D5F5F] py-2 sm:py-3 rounded-lg font-semibold hover:bg-[#C49B2A] transition-colors duration-300 text-sm sm:text-base"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Close
                </motion.button>
                <Link href="/" className="block">
                  <motion.button
                    className="w-full bg-gray-100 text-gray-700 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300 text-sm sm:text-base"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Back to Home
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookingPage;