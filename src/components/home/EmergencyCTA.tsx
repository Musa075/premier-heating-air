"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, AlertTriangle, ShieldCheck } from "lucide-react";

export default function EmergencyCTA() {
  return (
    <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden">
      {/* Background neon warning/pulsing red-orange-accent light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-secondary/10 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-30">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl glassmorphism glow-border p-8 sm:p-12 text-center flex flex-col items-center relative overflow-hidden"
        >
          {/* Decorative glowing overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 via-accent/5 to-secondary/5 -z-10" />

          {/* Alert Icon Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6 animate-pulse">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-xs font-black uppercase tracking-widest">
              Emergency Service Available
            </span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-2xl">
            Need HVAC Service Today? <br />
            <span className="text-gradient">We’re Ready to Help.</span>
          </h2>

          <p className="text-sm sm:text-base text-muted-text mt-4 max-w-xl leading-relaxed">
            Is your air conditioner blowing warm air or your furnace failing on a cold night? Don’t wait. Get fast, reliable, same-day HVAC repair dispatch in Glenwood.
          </p>

          {/* Large Call CTA */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4.5 justify-center w-full max-w-md">
            <a
              href="tel:+19125236122"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-black px-8 py-4.5 rounded-xl shadow-xl hover:shadow-secondary/20 transition-all hover:-translate-y-0.5 active:translate-y-0 text-sm uppercase tracking-wider group"
            >
              <Phone className="w-5 h-5 fill-current text-white animate-pulse group-hover:scale-110 transition-transform" />
              <span>Call Now: (912) 523-6122</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-xs text-muted-text font-bold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-green-400" />
              No emergency surcharge on first visit
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4.5 h-4.5 text-green-400" />
              Georgia-Certified Technicians
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
