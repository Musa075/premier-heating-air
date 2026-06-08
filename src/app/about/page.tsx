import React from "react";
import { Star, ShieldCheck, Heart, Award, Users, MapPin } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";

export const metadata = {
  title: "About Our Team",
  description: "Learn more about Premier Heating & Air. Local, certified HVAC contractors dedicated to serving homeowners and businesses in Glenwood, GA.",
};

export default function AboutPage() {
  const certifications = [
    "EPA Universal Certified",
    "Licensed Georgia HVAC Contractor",
    "Fully Insured for Commercial Operations",
    "Over 15+ Years Combined Field Experience",
  ];

  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <AboutHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-30">
          {/* Company Story & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 text-left">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-6">
              Our Story & Local Roots
            </h2>
            <div className="flex flex-col gap-4.5 text-sm sm:text-base text-muted-text leading-relaxed font-medium">
              <p>
                Founded on the belief that local homeowners deserve fast, professional, and upfront heating and cooling solutions, Premier Heating & Air has grown from a single truck service to a leading HVAC contractor in Glenwood, Georgia.
              </p>
              <p>
                Unlike larger corporations with high overheads and sales-driven commissions, our business model focuses on genuine diagnostic transparency. We work closely with our clients, troubleshooting the actual root causes of system failure and providing fair, flat-rate options.
              </p>
              <p>
                We service all major brands of heat pumps, central air conditioning units, gas and electric furnaces, and commercial packaged systems. No matter the scale of the job, we deliver premium results.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl glassmorphism glow-border p-6 sm:p-8 relative">
              <h3 className="font-heading font-bold text-lg text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                Certifications & Badges
              </h3>
              <ul className="flex flex-col gap-4.5">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3 text-sm text-white font-semibold">
                    <ShieldCheck className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-white/5">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-white mb-2">Customer First</h3>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
              We listen, explain all repair routes clearly, and never push products you don't actually need.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-4">
              <Heart className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-white mb-2">Local Commitment</h3>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
              We live and work in Glenwood, GA. We take pride in building long-lasting relations with our neighbors.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-4">
              <MapPin className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-white mb-2">Upfront Honesty</h3>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed">
              We provide fixed quotes before we turn a single wrench, eliminating unpleasant pricing surprises.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
