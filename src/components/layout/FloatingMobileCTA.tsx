import React from "react";
import Link from "next/link";
import { Phone, Calendar } from "lucide-react";

export default function FloatingMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0A1931]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 lg:hidden flex gap-3 shadow-[0_-8px_30px_rgb(0,0,0,0.12)]">
      <a
        href="tel:+19125236122"
        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-extrabold py-3 px-4 rounded-xl shadow-lg transition-transform active:scale-95 duration-150 text-sm"
      >
        <Phone className="w-4 h-4 fill-current text-white animate-pulse" />
        <span>Call Now</span>
      </a>
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-bold py-3 px-4 rounded-xl border border-white/10 transition-transform active:scale-95 duration-150 text-sm"
      >
        <Calendar className="w-4 h-4 text-accent" />
        <span>Book Service</span>
      </Link>
    </div>
  );
}
