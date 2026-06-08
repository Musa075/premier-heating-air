"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Check, Star } from "lucide-react";

export default function MaintenancePlans() {
  const plans = [
    {
      name: "Seasonal Tune-Up",
      price: "$89",
      period: "per visit",
      desc: "Ideal for homeowners looking for a single system health check before the peak summer or winter weather.",
      features: [
        "15-Point cooling/heating inspection",
        "Thermostat calibration check",
        "Air filter cleaning & replacement (filter extra)",
        "Electrical component testing",
        "Condenser coil cleaning inspection",
      ],
      popular: false,
      cta: "Schedule Inspection",
    },
    {
      name: "Premier Comfort Plan",
      price: "$19",
      period: "per month",
      desc: "Our gold standard membership. Keeps your system running at peak efficiency all year while locking in priority discounts.",
      features: [
        "2 Comprehensive seasonal inspections annually",
        "15% Discount on all HVAC parts & repairs",
        "Priority scheduling (skip the waitlist)",
        "Zero diagnostic fees with active repairs",
        "Extends heating & cooling system lifespan",
        "Transferable agreement if you sell your home",
      ],
      popular: true,
      cta: "Join the Club Now",
    },
  ];

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1931]/30 overflow-hidden border-y border-white/5">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block">
            Preventative Care
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
            HVAC Maintenance Plans <br />
            <span className="text-gradient">That Save You Money</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed">
            Prevent up to 85% of unexpected breakdowns and lower utility bills with regular system tune-ups. Choose the level of coverage that fits your home.
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border ${
                plan.popular
                  ? "bg-[#0A1931]/80 border-accent/40 shadow-2xl shadow-accent/5 glow-border"
                  : "glassmorphism border-white/5"
              }`}
            >
              {/* Popular Badge Decoration */}
              {plan.popular && (
                <div className="absolute top-0 right-0 w-36 h-36 bg-accent/5 rounded-bl-full flex items-center justify-center -z-10 pointer-events-none" />
              )}

              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-base font-extrabold text-white">{plan.name}</span>
                  {plan.popular && (
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/15 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" />
                      Best Value
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mb-6">
                  <span className="text-4xl sm:text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-xs text-muted-text font-bold uppercase tracking-wider">
                    / {plan.period}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-text mb-8 leading-relaxed">
                  {plan.desc}
                </p>

                {/* Features List */}
                <div className="border-t border-white/5 pt-6 mb-8">
                  <ul className="flex flex-col gap-3.5">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-white font-medium">
                        <Check className="w-4.5 h-4.5 text-accent flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <Link
                href="/contact"
                className={`w-full text-center py-3.5 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-200 ${
                  plan.popular
                    ? "bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white shadow-lg hover:shadow-secondary/20"
                    : "bg-white/5 border border-white/10 hover:bg-white/10 text-white"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Small bottom note */}
        <div className="text-center mt-12 text-xs text-muted-text font-semibold flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-green-400" />
          <span>Both plans qualify for local warranty checks and custom Georgia utility rebates.</span>
        </div>
      </div>
    </section>
  );
}
