"use client";

import React from "react";
import { motion } from "framer-motion";
import { CalendarRange, ShieldAlert, BadgeCheck } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      num: "01",
      icon: CalendarRange,
      title: "Schedule Service",
      desc: "Call (912) 523-6122 or fill out our online form. We schedule a convenient dispatch window and send a certified technician to your home.",
    },
    {
      num: "02",
      icon: ShieldAlert,
      title: "Expert Diagnosis",
      desc: "Our tech performs a comprehensive multi-point diagnostic on your system, isolates the problem, and explains repair options with upfront pricing.",
    },
    {
      num: "03",
      icon: BadgeCheck,
      title: "Comfort Restored",
      desc: "We perform the repair on-site using premium replacement parts. We test the entire system to guarantee your cooling or heating is fully restored.",
    },
  ];

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1931]/30 overflow-hidden border-y border-white/5">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block">
            Our Process
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
            How We Get Your System <br />
            <span className="text-gradient">Up and Running</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed">
            Restoring your home&apos;s temperature should be simple and stress-free. Here&apos;s what you can expect when working with Premier.
          </p>
        </div>

        {/* Steps Grid with connection line */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
          {/* Connecting Line for desktop */}
          <div className="hidden md:block absolute top-[68px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-secondary/35 via-accent/35 to-secondary/35 -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col items-center text-center px-4"
              >
                {/* Step Circle */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-[#0A1931] border-2 border-accent flex items-center justify-center text-accent shadow-xl relative z-10">
                    <Icon className="w-6 h-6" />
                  </div>
                  {/* Step number badge */}
                  <span className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-secondary border border-white/10 text-white font-extrabold text-[10px] flex items-center justify-center">
                    {step.num}
                  </span>
                </div>

                {/* Text Content */}
                <h3 className="font-heading font-extrabold text-xl text-white mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
