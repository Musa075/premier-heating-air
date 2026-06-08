import React from "react";
import Link from "next/link";
import { BadgeDollarSign, Check, Phone, ShieldCheck, Sparkles, Receipt } from "lucide-react";
import FinancingHero from "@/components/financing/FinancingHero";

export const metadata = {
  title: "Financing Plans",
  description: "Learn about HVAC financing options and payment plans for AC repair, furnace install, and heat pump replacements with Premier Heating & Air in Glenwood, GA.",
};

const programs = [
  {
    title: "Flexible Monthly Financing",
    desc: "Spread the cost of your heating & cooling installation over manageable monthly installments.",
    details: [
      "Quick credit application & instant approvals",
      "Low APR plans available for qualified buyers",
      "No down payment options on central AC and furnaces",
      "No pre-payment penalties",
    ],
  },
  {
    title: "Georgia Utility Rebates",
    desc: "Many local power utilities offer cash-back incentives when upgrading to energy-efficient SEER2 systems.",
    details: [
      "Up to $500+ in local utility rebates for central cooling",
      "Heat pump efficiency rebates",
      "We handle the rebate validation & processing paperwork",
      "Integrates with federal energy efficiency initiatives",
    ],
  },
  {
    title: "Federal HVAC Tax Credits",
    desc: "The Energy Efficient Home Improvement Credit (Section 25C) provides federal tax incentives for qualifying upgrades.",
    details: [
      "Up to 30% tax credit for qualified heat pumps (max $2,000)",
      "Up to $600 tax credit for qualifying high-efficiency AC units",
      "Applies directly to your annual federal tax filing",
      "Certified energy efficiency stickers provided",
    ],
  },
];

export default function FinancingPage() {
  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <FinancingHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow orb */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[450px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-30">

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-10 md:pt-20 mb-16">
          {programs.map((prog, idx) => (
            <div
              key={prog.title}
              className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Icon header */}
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent mb-6">
                  {idx === 0 ? (
                    <BadgeDollarSign className="w-5.5 h-5.5 text-accent" />
                  ) : idx === 1 ? (
                    <Sparkles className="w-5.5 h-5.5 text-accent" />
                  ) : (
                    <Receipt className="w-5.5 h-5.5 text-accent" />
                  )}
                </div>

                <h3 className="font-heading font-extrabold text-xl text-white mb-3 tracking-tight">
                  {prog.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium mb-6">
                  {prog.desc}
                </p>

                {/* Details List */}
                <div className="border-t border-white/5 pt-5 mb-8">
                  <ul className="flex flex-col gap-3">
                    {prog.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-xs sm:text-sm text-white font-medium">
                        <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <Link
                href="/contact"
                className="w-full text-center py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition-colors mt-auto"
              >
                Apply for Program
              </Link>
            </div>
          ))}
        </div>

        {/* Support Section */}
        <div className="p-8 rounded-3xl glassmorphism border border-white/5 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="text-left md:col-span-2">
            <h3 className="font-heading font-extrabold text-xl text-white mb-2 flex items-center gap-2">
              Have questions about pricing?
            </h3>
            <p className="text-xs sm:text-sm text-muted-text leading-relaxed font-medium">
              Our billing and financing specialists are available to discuss installment loans, payment terms, and utility paperwork over the phone.
            </p>
          </div>
          <div className="flex justify-end">
            <a
              href="tel:+19125236122"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-secondary to-accent text-white font-black px-6 py-3.5 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 fill-current text-white animate-pulse" />
              <span>Talk to Billing</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
