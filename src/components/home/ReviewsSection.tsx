"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function ReviewsSection() {
  const reviews = [
    {
      name: "Sarah M.",
      location: "Glenwood, GA",
      stars: 5,
      date: "2 weeks ago",
      text: "Our AC stopped blowing cold air on a Sunday afternoon. I called Premier and they had a technician out within two hours! He diagnosed a faulty capacitor and had it replaced in 20 minutes. Upfront pricing and fantastic service.",
    },
    {
      name: "David K.",
      location: "Vidalia, GA",
      stars: 5,
      date: "1 month ago",
      text: "We hired Premier to replace our old heating and cooling system with a modern heat pump. Their team was incredibly professional, cleaned up everything, and the new system keeps our electric bill much lower. Excellent work!",
    },
    {
      name: "Robert L.",
      location: "Dublin, GA",
      stars: 5,
      date: "3 weeks ago",
      text: "Honest service is hard to find, but these guys nailed it. The tech checked my furnace, told me it only needed a thorough cleaning instead of a costly replacement that another company suggested. They have earned my lifetime business.",
    },
    {
      name: "Emily R.",
      location: "Eastman, GA",
      stars: 5,
      date: "2 months ago",
      text: "Very professional from start to finish. They arrived on time, wore shoe covers in the house, and did a complete maintenance service on both our units. Highly recommend Premier Heating & Air!",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block">
            Testimonials
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
            What Our Customers <br />
            <span className="text-gradient">Are Saying About Us</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed">
            We take pride in providing exceptional HVAC repair and installation across Glenwood, GA. Read real reviews from real neighbors.
          </p>
        </div>

        {/* Carousel & Stats Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Rating Summary */}
          <div className="lg:col-span-4 flex flex-col text-left justify-center bg-white/[0.03] border border-white/5 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none" />
            <span className="text-6xl font-black text-white leading-none">4.9</span>
            <div className="flex items-center gap-1 text-yellow-400 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5.5 h-5.5 fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold text-white mt-2">Average Customer Rating</span>
            <p className="text-xs text-muted-text mt-3.5 leading-relaxed">
              Based on over 120+ reviews from residential and commercial clients across our Georgia service region.
            </p>

            <div className="border-t border-white/5 mt-6 pt-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-text">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>100% Verified Google Reviews</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-text">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>On-time arrival guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive testimonial carousel */}
          <div className="lg:col-span-8 flex flex-col relative">
            <div className="relative min-h-[260px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                  className="w-full rounded-3xl glassmorphism glow-border p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    {/* Stars and quote icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1 text-yellow-400">
                        {[...Array(reviews[currentIndex].stars)].map((_, i) => (
                          <Star key={i} className="w-4.5 h-4.5 fill-current" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-accent/25" />
                    </div>

                    <p className="text-sm sm:text-base text-white leading-relaxed italic mb-8">
                      &ldquo;{reviews[currentIndex].text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto border-t border-white/5 pt-4">
                    <div>
                      <span className="block text-sm font-extrabold text-white">
                        {reviews[currentIndex].name}
                      </span>
                      <span className="block text-[10px] text-muted-text font-bold uppercase tracking-wider mt-0.5">
                        {reviews[currentIndex].location}
                      </span>
                    </div>
                    <span className="text-xs text-muted-text font-medium bg-white/5 px-2.5 py-1 rounded-lg">
                      {reviews[currentIndex].date}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-3.5 mt-6 justify-end">
              <button
                onClick={handlePrev}
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
