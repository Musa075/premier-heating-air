"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, ShieldCheck, Check } from "lucide-react";

export default function ServiceAreas() {
  const primaryCities = [
    "Glenwood",
    "Dublin",
    "Vidalia",
    "Eastman",
    "McRae",
    "Soperton",
    "Mount Vernon",
  ];

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute bottom-0 right-1/3 w-[450px] h-[200px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Map/Visual representation */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative flex justify-center">
            {/* Glass Container resembling map layout */}
            <div className="w-full max-w-md rounded-3xl glassmorphism p-6 sm:p-8 border border-white/5 glow-border relative overflow-hidden flex flex-col items-center">
              {/* Fake visual map design with grid */}
              <div className="absolute inset-0 bg-[#ffffff02] bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {/* Map Glow Radar ring */}
              <div className="relative w-52 h-52 bg-secondary/5 border border-white/5 rounded-full flex items-center justify-center animate-pulse duration-3000">
                <div className="absolute w-36 h-36 bg-accent/5 border border-white/10 rounded-full animate-ping duration-[3000ms]" />
                <div className="absolute w-20 h-20 bg-secondary/15 rounded-full flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-accent animate-bounce" />
                </div>
              </div>

              {/* Coverage stats */}
              <div className="mt-8 grid grid-cols-2 gap-4 w-full relative z-10">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                  <span className="block text-2xl font-black text-white leading-none">35mi</span>
                  <span className="block text-[10px] font-bold text-muted-text uppercase tracking-wider mt-1.5">
                    Service Radius
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                  <span className="block text-2xl font-black text-accent leading-none">100%</span>
                  <span className="block text-[10px] font-bold text-muted-text uppercase tracking-wider mt-1.5">
                    Local GA Coverage
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-muted-text">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>Licensed for Residential & Commercial dispatch</span>
              </div>
            </div>
          </div>

          {/* Right Side: Copy & List */}
          <div className="lg:col-span-6 order-1 lg:order-2 text-left flex flex-col">
            <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block w-fit">
              Service Area
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
              Georgia Communities <br />
              <span className="text-gradient">We Keep Comfortable</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-text mt-5 leading-relaxed">
              Based in Glenwood, GA, Premier Heating & Air dispatches certified HVAC technicians to service, repair, and install systems across our nearby towns and rural communities.
            </p>

            {/* List of towns */}
            <div className="grid grid-cols-2 gap-3.5 mt-8">
              {primaryCities.map((city, idx) => (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/20 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-bold text-white leading-none">{city}</span>
                </motion.div>
              ))}
            </div>

            {/* General CTA Link */}
            <div className="mt-10">
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline group"
              >
                <span>Check Coverage for Your Neighborhood</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
