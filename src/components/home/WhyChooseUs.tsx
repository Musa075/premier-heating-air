"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, DollarSign, MapPin, Award, PhoneCall, ShieldCheck } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Users,
      title: "Experienced Team",
      desc: "Our technicians undergo constant training and carry certifications in the latest heating and cooling systems.",
    },
    {
      icon: DollarSign,
      title: "Honest Upfront Pricing",
      desc: "We diagnose first and detail exactly what needs repair. You approve the transparent price before any work begins.",
    },
    {
      icon: MapPin,
      title: "Local Georgia Experts",
      desc: "As a local contractor based right in Glenwood, GA, we know local weather patterns and structure systems for optimal regional performance.",
    },
    {
      icon: Award,
      title: "Quality Workmanship",
      desc: "We stand behind our labor. Every repair, installation, and filter swap is handled with extreme attention to detail.",
    },
    {
      icon: PhoneCall,
      title: "Responsive 24/7 Support",
      desc: "AC failures don't stick to office hours. Our emergency dispatch team is ready to restore your home comfort day or night.",
    },
  ];

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1931]/30 overflow-hidden border-y border-white/5">
      {/* Background glow orb */}
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Bold Promise */}
          <div className="lg:col-span-5 text-left flex flex-col">
            <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block w-fit">
              Our Difference
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
              Why Homeowners <br />
              Trust <span className="text-gradient">Premier HVAC</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-text mt-5 leading-relaxed max-w-md">
              We treat your home like our own. Our focus on speed, precision, and honest relationships has made us a leading choice for residential and commercial heating and cooling.
            </p>

            {/* Glowing Metric Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mt-8 p-6 rounded-3xl glassmorphism glow-border flex items-center gap-4.5 w-fit"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-2xl font-black text-white leading-none">100%</span>
                <span className="block text-xs font-bold text-muted-text uppercase tracking-wider mt-1.5">
                  Warrantied Satisfaction
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Features Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`p-6 rounded-3xl bg-white/[0.04] border border-white/5 hover:bg-white/[0.06] hover:border-white/10 transition-all ${
                    index === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-4">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-base font-extrabold text-white mb-2 leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
