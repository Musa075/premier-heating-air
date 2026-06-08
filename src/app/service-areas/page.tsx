import React from "react";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Check, Clock } from "lucide-react";
import ServiceAreasHero from "@/components/service-areas/ServiceAreasHero";

export const metadata = {
  title: "Our Service Areas",
  description: "Premier Heating & Air services residential & commercial heating and cooling in Glenwood, Dublin, Vidalia, Eastman, McRae, Soperton, and Mount Vernon, GA.",
};

const cities = [
  { name: "Glenwood", zip: "30428", county: "Wheeler County", desc: "Our main headquarters. We provide rapid diagnostic dispatch and furnace/AC installs within minutes of calling." },
  { name: "Dublin", zip: "31021", county: "Laurens County", desc: "Serving homes and businesses with high-efficiency cooling replacements and seasonal tune-ups." },
  { name: "Vidalia", zip: "30474", county: "Toombs County", desc: "Famous for onions and warm weather. We keep Vidalia homes comfortable with fast cooling repairs and indoor air filters." },
  { name: "Eastman", zip: "31023", county: "Dodge County", desc: "Comprehensive heating & air troubleshooting, duct calibrating, and preventative maintenance checkups." },
  { name: "McRae", zip: "31055", county: "Telfair County", desc: "Reputable local HVAC repair and compressor swaps. Fast response guarantees year-round." },
  { name: "Soperton", zip: "30457", county: "Treutlen County", desc: "Certified heat pump installations, furnace diagnostics, and whole-house purification systems." },
  { name: "Mount Vernon", zip: "30445", county: "Montgomery County", desc: "Local AC repair dispatcher available 24/7. Trusted HVAC solutions for rural neighbors." },
];

export default function ServiceAreasPage() {
  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <ServiceAreasHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-30">

        {/* Cities Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10 md:pt-20">
          {cities.map((city) => (
            <div
              key={city.name}
              className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                {/* City Title */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5.5 h-5.5 text-accent" />
                    <h3 className="font-heading font-extrabold text-lg text-white">
                      {city.name}, GA
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-muted-text bg-white/5 px-2 py-0.5 rounded-md">
                    ZIP {city.zip}
                  </span>
                </div>

                <span className="block text-[11px] font-bold uppercase tracking-wider text-accent mb-3.5">
                  {city.county}
                </span>
                
                <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium mb-6">
                  {city.desc}
                </p>
              </div>

              {/* Action Button */}
              <Link
                href="/contact"
                className="w-full text-center py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Schedule Local Dispatch
              </Link>
            </div>
          ))}
        </div>

        {/* Radius Callout */}
        <div className="mt-16 p-8 rounded-3xl glassmorphism border border-white/5 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-left md:col-span-2">
            <h3 className="font-heading font-extrabold text-xl text-white mb-2">
              Don’t see your city listed?
            </h3>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium">
              We frequently service outlying areas and unincorporated communities surrounding Glenwood, GA. Give our dispatch coordinator a call to confirm service availability.
            </p>
          </div>
          <div className="flex justify-end">
            <a
              href="tel:+19125236122"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-secondary to-accent text-white font-black px-6 py-3.5 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 fill-current text-white animate-pulse" />
              <span>Call (912) 523-6122</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
