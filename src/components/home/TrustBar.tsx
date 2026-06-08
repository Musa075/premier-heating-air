import React from "react";
import { Star, ShieldAlert, BadgeCheck, Clock } from "lucide-react";

export default function TrustBar() {
  const items = [
    {
      icon: Star,
      title: "4.9-Star Google Rating",
      subtitle: "Top-Rated HVAC in Glenwood",
      iconColor: "text-yellow-400",
    },
    {
      icon: ShieldAlert,
      title: "Licensed & Experienced",
      subtitle: "Certified Georgia Contractors",
      iconColor: "text-accent",
    },
    {
      icon: Clock,
      title: "Fast Response Times",
      subtitle: "24/7 Urgent Dispatch",
      iconColor: "text-secondary",
    },
    {
      icon: BadgeCheck,
      title: "100% Satisfaction Focused",
      subtitle: "All repairs warrantied",
      iconColor: "text-green-400",
    },
  ];

  return (
    <div className="w-full bg-[#0A1931]/60 border-y border-white/10 relative z-30 py-6 sm:py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-white/5">
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex items-center gap-3.5 px-4 justify-start sm:justify-center md:first:pl-0 md:last:pr-0 ${
              index >= 2 ? "pt-5 md:pt-0" : ""
            }`}
          >
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
              <item.icon className={`w-5 sm:w-6 h-5 sm:h-6 ${item.iconColor}`} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-sm sm:text-base text-white tracking-tight leading-tight">
                {item.title}
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-muted-text mt-0.5">
                {item.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
