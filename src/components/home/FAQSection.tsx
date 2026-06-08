"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQSection() {
  const faqs: FAQItem[] = [
    {
      q: "What are the signs that my air conditioner needs repair?",
      a: "Look out for weak airflow, warm air blowing from the vents, frequent cycling, strange noises (squealing or grinding), unusual odors, or unexpected increases in your energy bill. If you notice any of these, contact us for a professional diagnostic review.",
    },
    {
      q: "How often should I change my HVAC air filters?",
      a: "Generally, we recommend replacing standard 1-inch pleated filters every 30 to 90 days. If you have pets, allergies, or multiple residents, you may need to replace them closer to every 30 days to ensure clean indoor air and protect your blower motor.",
    },
    {
      q: "What is the average lifespan of a residential HVAC system in Georgia?",
      a: "With routine preventative maintenance, most modern heat pumps and central AC systems last 12 to 15 years, while gas furnaces can last 15 to 20 years. Georgia heat and humidity can cause systems to work harder, making routine maintenance essential.",
    },
    {
      q: "Is it better to repair my old AC or replace it entirely?",
      a: "A good rule of thumb is the 'Rule of 5,000': multiply the age of the system by the repair cost. If the result exceeds $5,000, replacing the unit is often the more cost-effective long-term decision, especially considering the higher energy efficiency of newer models.",
    },
    {
      q: "What are the benefits of installing a heat pump?",
      a: "Heat pumps are highly efficient hybrid systems that provide both heating in winter and cooling in summer. Because they transfer heat rather than generating it, they consume significantly less electricity than traditional furnaces, reducing monthly bills.",
    },
    {
      q: "How can I lower my heating and cooling energy bills?",
      a: "You can reduce energy costs by scheduling seasonal maintenance, installing a programmable smart thermostat, keeping air registers unblocked, upgrading to a high-SEER2 system, and ensuring your home has proper attic insulation and weatherstripping.",
    },
    {
      q: "What is SEER2 and why does it matter?",
      a: "SEER2 (Seasonal Energy Efficiency Ratio 2) is the updated federal standard measuring air conditioning and heat pump cooling efficiency. Higher SEER2 ratings mean the system consumes less electricity to cool your home, leading to lower monthly power bills.",
    },
    {
      q: "What does 'Emergency HVAC Service' cover?",
      a: "Our emergency service covers heating or cooling failures during extreme outdoor temperatures, refrigerant leaks, electrical issues causing system failure, or strange burning smells. We offer 24/7 emergency dispatch to restore safe temperatures.",
    },
    {
      q: "How do I know if my indoor air quality (IAQ) is poor?",
      a: "Signs of poor IAQ include high dust accumulation, frequent allergy flare-ups, dry or itchy skin, indoor mold growth, or persistent stale odors. We install whole-home air filtration systems, UV lights, and dehumidifiers to address these concerns.",
    },
    {
      q: "Why is my AC freezing up or forming ice?",
      a: "AC systems typically freeze due to restricted airflow (clogged filters, closed vents) or low refrigerant levels. Operating a frozen AC can cause permanent damage to your compressor. Turn off the system immediately and contact a technician.",
    },
    {
      q: "Do you offer financing options for system replacements?",
      a: "Yes! We offer flexible financing plans to help homeowners fit a new heating and cooling system replacement into their monthly budget. We can assist you with quick credit applications and discuss available factory rebates.",
    },
    {
      q: "What is included in a preventative maintenance tune-up?",
      a: "Our seasonal tune-ups include checking refrigerant levels, testing electrical connections, cleaning condenser and evaporator coils, calibrating the thermostat, checking the condensate drain line, and inspecting all safety switches.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#030712] overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-30">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block">
            FAQ Help Desk
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
            Frequently Asked <br />
            <span className="text-gradient">HVAC Questions</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed max-w-xl mx-auto">
            Find answers to common troubleshooting and heating & cooling efficiency questions. Feel free to contact our team for further support.
          </p>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#0A1931]/30 border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3.5 pr-4">
                    <HelpCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm sm:text-base font-extrabold text-white leading-snug">
                      {faq.q}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-text flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>

                {/* Animated Answer height */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-white/5 bg-white/[0.01]">
                        <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
