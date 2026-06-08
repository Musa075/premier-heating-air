import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Layers,
  Star,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: "AC Repair", href: "/services/ac-repair" },
    { name: "AC Installation", href: "/services/ac-installation" },
    { name: "AC Replacement", href: "/services/ac-replacement" },
    { name: "Heating Repair", href: "/services/heating-repair" },
    { name: "Heating Installation", href: "/services/heating-installation" },
    { name: "Furnace Services", href: "/services/furnace-services" },
    { name: "Heat Pump Services", href: "/services/heat-pump-services" },
    { name: "HVAC Maintenance", href: "/services/hvac-maintenance" },
    { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
    { name: "Commercial HVAC", href: "/services/commercial-hvac" },
  ];

  const locations = [
    { name: "Glenwood", href: "/service-areas" },
    { name: "Dublin", href: "/service-areas" },
    { name: "Vidalia", href: "/service-areas" },
    { name: "Eastman", href: "/service-areas" },
    { name: "McRae", href: "/service-areas" },
    { name: "Soperton", href: "/service-areas" },
    { name: "Mount Vernon", href: "/service-areas" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Financing Plans", href: "/financing" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="w-full bg-[#030712] border-t border-white/10 relative z-30 pt-16 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background ambient lighting circle */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Information & Trust badges */}
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-lg tracking-tight leading-tight text-white">
                PREMIER
              </span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-accent">
                Heating & Air
              </span>
            </div>
          </Link>
          <p className="text-sm text-muted-text leading-relaxed">
            Reliable comfort, honest pricing, and premier results for homeowners and businesses
            throughout Glenwood and surrounding Georgia areas.
          </p>

          <div className="flex flex-col gap-3.5 mt-2">
            {/* Rating */}
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl p-3 w-fit">
              <div className="flex items-center gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-white">4.9 Stars Rated</span>
            </div>
            {/* License Info */}
            <div className="flex items-center gap-2 text-muted-text">
              <ShieldCheck className="w-5.5 h-5.5 text-accent flex-shrink-0" />
              <span className="text-xs font-bold">Licensed & Insured HVAC Team</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-bold text-sm text-white uppercase tracking-wider">
            Quick Links
          </span>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-text">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="hover:text-accent transition-colors duration-150 flex items-center gap-1 group"
                >
                  <span className="h-1 w-0 bg-accent rounded-full group-hover:w-1.5 transition-all duration-200" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-bold text-sm text-white uppercase tracking-wider">
            Our Services
          </span>
          <ul className="grid grid-cols-1 gap-2.5 text-sm text-muted-text">
            {services.slice(0, 7).map((service) => (
              <li key={service.name}>
                <Link
                  href={service.href}
                  className="hover:text-accent transition-colors duration-150 flex items-center gap-1 group"
                >
                  <span className="h-1 w-0 bg-accent rounded-full group-hover:w-1.5 transition-all duration-200" />
                  <span>{service.name}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-xs text-accent font-bold hover:underline">
                View All HVAC Services →
              </Link>
            </li>
          </ul>
        </div>

        {/* Location Info & Service Cities */}
        <div className="flex flex-col gap-5">
          <span className="font-heading font-bold text-sm text-white uppercase tracking-wider">
            Contact Details
          </span>
          <ul className="flex flex-col gap-3.5 text-sm text-muted-text">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <a
                href="https://www.google.com/maps/place/Premier+Heating+%26+Air/@32.30164,-82.770759,17z/data=!3m1!4b1!4m6!3m5!1s0x88f0fae5cd47a5e7:0x2e949a80fb81602!8m2!3d32.30164!4d-82.770759!16s%2Fg%2F11gh_7y2tc"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors duration-150"
              >
                2025 White Spring Rd, Glenwood, GA 30428
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-accent flex-shrink-0" />
              <a href="tel:+19125236122" className="hover:text-accent font-bold text-white transition-colors">
                (912) 523-6122
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <span className="block font-semibold text-white">Open 24 Hours</span>
                <span className="text-xs block text-accent">Emergency HVAC Dispatch Available</span>
              </div>
            </li>
          </ul>

          {/* Social Links */}
          <div className="flex items-center gap-3.5 mt-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary/20 hover:border-secondary transition-colors text-white hover:text-accent"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary/20 hover:border-secondary transition-colors text-white hover:text-accent"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-secondary/20 hover:border-secondary transition-colors text-white hover:text-accent"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Locations Badge Row */}
      <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8">
        <div className="flex flex-wrap items-center gap-2 justify-center lg:justify-start">
          <span className="text-xs font-bold text-white tracking-wide uppercase mr-2">
            Service Cities:
          </span>
          {locations.map((loc, idx) => (
            <React.Fragment key={loc.name}>
              <Link
                href={loc.href}
                className="text-xs text-muted-text hover:text-accent transition-colors font-medium"
              >
                {loc.name}, GA
              </Link>
              {idx < locations.length - 1 && (
                <span className="text-[10px] text-white/20 select-none">•</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-text gap-4">
        <span>
          &copy; {currentYear} Premier Heating & Air. All rights reserved. Licensed HVAC Contractors.
        </span>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-accent transition-colors">
            Privacy Policy
          </Link>
          <span className="text-white/10">|</span>
          <Link href="/terms" className="hover:text-accent transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
