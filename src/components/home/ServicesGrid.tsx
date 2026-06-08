"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wrench,
  Flame,
  Wind,
  Shield,
  Layers,
  Thermometer,
  ArrowRight,
  Building2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    slug: "ac-repair",
    name: "AC Repair",
    desc: "Same-day troubleshooting, leak detection, and compressor repairs to restore cooling instantly.",
    icon: Wrench,
    colSpan: "lg:col-span-2",
    badge: "Most Popular",
  },
  {
    slug: "ac-installation",
    name: "AC Installation",
    desc: "High-efficiency cooling installations tailored to your property size.",
    icon: Wind,
    colSpan: "lg:col-span-1",
  },
  {
    slug: "heating-repair",
    name: "Heating Repair",
    desc: "Rapid response diagnostics to fix heating failure on cold nights.",
    icon: Thermometer,
    colSpan: "lg:col-span-1",
  },
  {
    slug: "furnace-services",
    name: "Furnace Service",
    desc: "Preventative gas/electric furnace maintenance & blower diagnostics.",
    icon: Flame,
    colSpan: "lg:col-span-1",
  },
  {
    slug: "heat-pump-services",
    name: "Heat Pumps",
    desc: "Energy-efficient hybrid systems that heat and cool your space.",
    icon: Layers,
    colSpan: "lg:col-span-1",
  },
  {
    slug: "hvac-maintenance",
    name: "HVAC Maintenance",
    desc: "Keep utility costs low and prevent breakdowns with our comprehensive seasonal system tune-ups.",
    icon: Shield,
    colSpan: "lg:col-span-2",
    badge: "Recommended",
  },
  {
    slug: "indoor-air-quality",
    name: "Indoor Air Quality",
    desc: "Whole-home filters, UV purifiers, and dehumidifiers for clean air.",
    icon: Sparkles,
    colSpan: "lg:col-span-2",
  },
  {
    slug: "commercial-hvac",
    name: "Commercial HVAC",
    desc: "Comprehensive custom heating, cooling, and maintenance contracts designed specifically for Georgia business properties.",
    icon: Building2,
    colSpan: "lg:col-span-2",
  },
];

export default function ServicesGrid() {
  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block">
            What We Do
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
            HVAC Services Engineered for <br />
            <span className="text-gradient">Reliable Performance</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed">
            From emergency repairs to custom installations, our Georgia-certified technicians
            utilize state-of-the-art diagnostics to restore and maintain your comfort.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`group relative rounded-3xl glassmorphism p-6 sm:p-8 flex flex-col justify-between overflow-hidden border border-white/5 hover:border-white/15 ${service.colSpan}`}
              >
                {/* Glow Accent Card Backdrop */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full group-hover:bg-accent/10 transition-colors duration-300 -z-10" />

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#0A1931] border border-white/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    {service.badge && (
                      <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/15 px-2.5 py-1 rounded-full">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-heading font-extrabold text-xl text-white group-hover:text-accent transition-colors mb-3">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-text leading-relaxed mb-8">
                    {service.desc}
                  </p>
                </div>

                {/* Footer action link */}
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-accent transition-colors group/link mt-auto w-fit"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover/link:text-accent group-hover/link:translate-x-1 transition-all" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
