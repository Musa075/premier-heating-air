"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeDollarSign, Sparkles, Receipt } from "lucide-react";

export default function FinancingHero() {
  const stats = [
    { icon: BadgeDollarSign, value: "0% Down", label: "No Down Payments" },
    { icon: Sparkles, value: "$2,000+", label: "Max Federal Credits" },
    { icon: Receipt, value: "Instant", label: "Application Approvals" },
  ];

  return (
    <section className="relative w-full flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#030712]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-50 w-full pointer-events-none">
        <Image
          src="/images/financing-hero-bg.png"
          alt="Premier Heating & Air Financing Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/50 via-[#030712]/80 to-[#030712]" />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-10" />

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none z-10 animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[120px] pointer-events-none z-10 animate-pulse duration-[4000ms]" />

      <div className="max-w-7xl mx-auto w-full relative z-20 text-center">
        {/* Badge */}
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
          <span className="text-xs font-bold text-accent uppercase tracking-widest">
            Payment Options
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-white max-w-4xl mx-auto"
        >
          HVAC Financing & <br />
          <span className="text-gradient">Cost-Saving Plans</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-muted-text max-w-2xl mx-auto leading-relaxed"
        >
          Upgrading your heating and air system doesn&apos;t have to strain your savings. We offer flexible credit applications and help you secure all eligible state and federal rebates.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center hover:border-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-3.5">
                  <Icon className="w-5.5 h-5.5 text-accent" />
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white leading-none">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs text-muted-text uppercase font-bold tracking-wider mt-2.5">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
