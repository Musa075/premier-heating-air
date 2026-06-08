"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar, ShieldCheck, Award, Star, Settings } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#030712]">
      {/* Background Neon Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-secondary/10 blur-[100px] pointer-events-none animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full bg-accent/10 blur-[100px] pointer-events-none animate-pulse duration-[4000ms]" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-25 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col text-left">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mb-6"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            <span className="text-xs font-bold text-accent uppercase tracking-widest flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-current text-accent" />
              4.9-Star Rated Local HVAC Experts
            </span>
          </motion.div>

          {/* Main Headings */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white"
          >
            Premier Heating & Air <br />
            <span className="text-gradient">Reliable Comfort.</span> <br />
            <span className="text-gradient">Honest Service.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-base sm:text-lg text-muted-text max-w-xl leading-relaxed"
          >
            Fast, professional heating and cooling services throughout Glenwood and surrounding Georgia communities. Keep your home or business comfortable year-round.
          </motion.p>

          {/* Call-to-Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            <a
              href="tel:+19125236122"
              className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-extrabold px-8 py-4 rounded-xl shadow-xl hover:shadow-secondary/20 transition-all hover:-translate-y-0.5 active:translate-y-0 duration-200"
            >
              <Phone className="w-5 h-5 fill-current text-white animate-pulse" />
              <span>Call Now (912) 523-6122</span>
            </a>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2.5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-5 h-5 text-accent" />
              <span>Request Free Estimate</span>
            </Link>
          </motion.div>

          {/* Quick Trust Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 grid grid-cols-3 gap-4 border-t border-white/5 pt-8 max-w-md"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xl sm:text-2xl font-black text-white leading-none">4.9★</span>
              <span className="text-[10px] sm:text-xs text-muted-text uppercase font-bold tracking-wider">
                Google Review Rating
              </span>
            </div>
            <div className="flex flex-col gap-1 border-x border-white/5 px-4">
              <span className="text-xl sm:text-2xl font-black text-accent leading-none">24/7</span>
              <span className="text-[10px] sm:text-xs text-muted-text uppercase font-bold tracking-wider">
                Emergency Dispatch
              </span>
            </div>
            <div className="flex flex-col gap-1 pl-2">
              <span className="text-xl sm:text-2xl font-black text-white leading-none">100%</span>
              <span className="text-[10px] sm:text-xs text-muted-text uppercase font-bold tracking-wider">
                Satisfaction Guarantee
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Floating Card Panel */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Neon back glow outline card */}
          <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 via-accent/10 to-transparent blur-2xl rounded-3xl" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="w-full max-w-md rounded-3xl glassmorphism glow-border p-6 sm:p-8 flex flex-col relative z-20"
          >
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-1.5 flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent animate-spin-slow" />
              Rapid Response HVAC
            </h3>
            <p className="text-xs sm:text-sm text-muted-text mb-6">
              Need immediate assistance? Select a service option below or request an upfront transparent diagnostic quote in seconds.
            </p>

            <div className="flex flex-col gap-3.5 mb-6">
              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-black text-white leading-tight">Licensed & Insured</span>
                  <span className="text-[10px] text-muted-text mt-0.5 font-semibold">
                    Highly experienced local technicians
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-black text-white leading-tight">Honest Upfront Pricing</span>
                  <span className="text-[10px] text-muted-text mt-0.5 font-semibold">
                    No hidden fees or surprise diagnostic costs
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact Form Mini Panel */}
            <Link
              href="/contact"
              className="w-full text-center bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider"
            >
              Book Service Online Now
            </Link>
          </motion.div>

          {/* Small floating metric widget on the right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            className="absolute -right-4 -top-8 hidden sm:flex items-center gap-2 bg-[#0A1931]/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-xl z-30 pointer-events-auto"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">Status</span>
              <span className="text-xs font-extrabold text-green-400 leading-normal mt-0.5">Technicians Active</span>
            </div>
          </motion.div>

          {/* Small floating widget on the left bottom */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            whileHover={{ scale: 1.05 }}
            className="absolute -left-4 -bottom-10 hidden sm:flex items-center gap-2 bg-[#0A1931]/85 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-xl z-30 pointer-events-auto"
          >
            <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center text-accent">
              <Award className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">Response</span>
              <span className="text-xs font-extrabold text-accent leading-normal mt-0.5">&lt; 1 Hour Average</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
