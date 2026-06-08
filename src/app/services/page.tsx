import React from "react";
import Link from "next/link";
import { Wrench, Wind, Layers, Thermometer, Flame, Shield, Sparkles, Building2, ArrowRight } from "lucide-react";
import ServicesHero from "@/components/services/ServicesHero";

export const metadata = {
  title: "Our HVAC Services",
  description: "Browse our cooling, heating, air quality, and commercial HVAC services in Glenwood, GA. Same-day repairs, replacements, and maintenance.",
};

const serviceGroups = [
  {
    title: "Air Conditioning Solutions",
    desc: "Stay cool during hot Georgia summers with our professional AC diagnostics, energy-saving replacements, and maintenance programs.",
    services: [
      { name: "AC Repair", slug: "ac-repair", icon: Wrench, desc: "Troubleshoot leaks, recharge refrigerants, and fix blower components." },
      { name: "AC Installation", slug: "ac-installation", icon: Wind, desc: "Energy-efficient cooling systems custom sized for your space." },
      { name: "AC Replacement", slug: "ac-replacement", icon: Layers, desc: "Upgrade worn-out units to modern high-efficiency SEER2 models." },
    ],
  },
  {
    title: "Heating & Furnace Solutions",
    desc: "Ensure your family stays warm with reliable gas and electric furnace troubleshooting, heat pump setups, and seasonal safety cleanings.",
    services: [
      { name: "Heating Repair", slug: "heating-repair", icon: Thermometer, desc: "Fix blower malfunctions, igniters, and faulty thermostats." },
      { name: "Heating Installation", slug: "heating-installation", icon: Flame, desc: "New furnace and heat pump systems designed for efficiency." },
      { name: "Furnace Services", slug: "furnace-services", icon: Flame, desc: "Cleanings, diagnostics, and heat exchanger crack checks." },
      { name: "Heat Pump Services", slug: "heat-pump-services", icon: Layers, desc: "Install and service versatile hybrid climate units." },
    ],
  },
  {
    title: "Maintenance & Air Quality",
    desc: "Keep your utility bills low, extend equipment lifespan, and breathe cleaner, allergen-free air with our purification and club plans.",
    services: [
      { name: "HVAC Maintenance", slug: "hvac-maintenance", icon: Shield, desc: "Seasonal tune-ups, filter cleaning, and safety inspections." },
      { name: "Indoor Air Quality", slug: "indoor-air-quality", icon: Sparkles, desc: "Install whole-house air filtration and UV sterilization." },
    ],
  },
  {
    title: "Commercial HVAC Services",
    desc: "Keep your employees and clients comfortable. We handle commercial zoning systems, regular maintenance contracts, and heavy repairs.",
    services: [
      { name: "Commercial HVAC", slug: "commercial-hvac", icon: Building2, desc: "Customized heating & cooling systems for Georgia businesses." },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <ServicesHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-30">

        {/* Service Categories Loop */}
        <div className="flex flex-col gap-16 pt-10 md:pt-20">
          {serviceGroups.map((group, idx) => (
            <div key={group.title} className="flex flex-col text-left">
              <div className="border-b border-white/5 pb-4 mb-8">
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                  {group.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted-text mt-2 max-w-2xl leading-relaxed">
                  {group.desc}
                </p>
              </div>

              {/* Category Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.slug}
                      className="group p-6 sm:p-8 rounded-3xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-5 group-hover:scale-110 transition-transform">
                          <Icon className="w-5.5 h-5.5 text-accent" />
                        </div>
                        <h3 className="font-heading font-bold text-lg text-white mb-2">
                          {service.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-text leading-relaxed mb-6 font-medium">
                          {service.desc}
                        </p>
                      </div>

                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-white hover:text-accent transition-colors group/link mt-auto w-fit"
                      >
                        <span>Request Details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted-text group-hover/link:text-accent group-hover/link:translate-x-0.5 transition-all" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
  );
}
