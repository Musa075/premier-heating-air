"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Calendar,
  ChevronDown,
  Wrench,
  Flame,
  Wind,
  Shield,
  Layers,
  Thermometer,
  ArrowRight,
  Clock,
} from "lucide-react";

const services = [
  {
    name: "AC Repair",
    href: "/services/ac-repair",
    icon: Wrench,
    desc: "Fast diagnostics & expert cooling repair",
  },
  {
    name: "AC Installation",
    href: "/services/ac-installation",
    icon: Wind,
    desc: "Energy-efficient air cooling solutions",
  },
  {
    name: "AC Replacement",
    href: "/services/ac-replacement",
    icon: Layers,
    desc: "Modernize your HVAC system for efficiency",
  },
  {
    name: "Heating Repair",
    href: "/services/heating-repair",
    icon: Thermometer,
    desc: "Rapid heating diagnostics & fixes",
  },
  {
    name: "Heating Installation",
    href: "/services/heating-installation",
    icon: Flame,
    desc: "High-efficiency furnace & heating setup",
  },
  {
    name: "Furnace Services",
    href: "/services/furnace-services",
    icon: Flame,
    desc: "Gas & electric furnace troubleshooting",
  },
  {
    name: "Heat Pump Services",
    href: "/services/heat-pump-services",
    icon: Layers,
    desc: "Year-round heating & cooling hybrids",
  },
  {
    name: "HVAC Maintenance",
    href: "/services/hvac-maintenance",
    icon: Shield,
    desc: "Preventative tune-ups & multi-point inspections",
  },
  {
    name: "Indoor Air Quality",
    href: "/services/indoor-air-quality",
    icon: Wind,
    desc: "Filtration, purification & humidity control",
  },
  {
    name: "Commercial HVAC",
    href: "/services/commercial-hvac",
    icon: Shield,
    desc: "Heavy-duty commercial system services",
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-md ${scrolled
            ? "glassmorphism py-2.5 shadow-xl border-b border-white/10"
            : "bg-[#030712]/90 border-b border-white/5 py-4"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand Name */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-all duration-300">
              <Layers className="w-5.5 h-5.5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight leading-tight bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent">
                PREMIER
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-accent">
                Heating & Air
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/" ? "text-accent" : "text-white"
                }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <Link
                href="/services"
                onMouseEnter={() => setDropdownOpen(true)}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname.startsWith("/services") ? "text-accent" : "text-white"
                  }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </Link>

              {/* Mega Dropdown */}
              <div
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute left-1/2 -translate-x-1/2 mt-3 w-[640px] rounded-2xl shadow-2xl bg-[#071225] p-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 border border-white/10"
              >
                <div className="grid grid-cols-2 gap-2 max-h-[380px] overflow-y-auto pr-1">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.name}
                        href={service.href}
                        className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-white/5 border border-transparent hover:border-white/5 ${pathname === service.href ? "bg-white/5 border-white/10" : ""
                          }`}
                      >
                        <div className="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center text-accent flex-shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col text-left">
                          <span className="text-xs font-bold text-white hover:text-accent transition-colors">
                            {service.name}
                          </span>
                          <span className="text-[10px] text-muted-text mt-0.5 leading-normal">
                            {service.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="border-t border-white/10 mt-4 pt-3 flex items-center justify-between px-2">
                  <span className="text-[10px] font-bold text-muted-text uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-accent animate-pulse" />
                    Available for 24/7 Emergency Repairs
                  </span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline group/banner"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/about" ? "text-accent" : "text-white"
                }`}
            >
              About
            </Link>

            <Link
              href="/service-areas"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/service-areas" ? "text-accent" : "text-white"
                }`}
            >
              Service Areas
            </Link>

            <Link
              href="/reviews"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/reviews" ? "text-accent" : "text-white"
                }`}
            >
              Reviews
            </Link>

            <Link
              href="/financing"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/financing" ? "text-accent" : "text-white"
                }`}
            >
              Financing
            </Link>

            <Link
              href="/contact"
              className={`font-semibold text-sm transition-colors duration-200 hover:text-accent ${pathname === "/contact" ? "text-accent" : "text-white"
                }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+19125236122"
              className="flex items-center gap-2 font-bold text-sm px-4.5 py-2.5 rounded-xl border border-accent/20 hover:border-accent bg-[#0A1931] hover:bg-secondary/15 text-white transition-all duration-200 group shadow-md"
            >
              <Phone className="w-4 h-4 text-accent animate-pulse group-hover:scale-110 transition-transform" />
              <span>(912) 523-6122</span>
            </a>
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary/90 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg hover:shadow-secondary/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Request Quote</span>
            </Link>
          </div>

          {/* Mobile Navigation Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+19125236122"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-accent hover:bg-white/10"
              title="Call Us Now"
            >
              <Phone className="w-5 h-5 fill-current text-accent" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      {isOpen && (
        <div className="fixed inset-0 top-[73px] z-[999] lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#030712]/85 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />

          {/* Drawer Menu Container */}
          <div className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-[#0A1931]/95 border-l border-white/10 shadow-2xl flex flex-col p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
              <span className="font-heading font-extrabold text-lg text-white">
                Menu Navigation
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/5 text-muted-text"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4.5 text-base font-semibold text-white">
              <Link
                href="/"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/" ? "text-accent font-bold" : ""
                  }`}
              >
                Home
              </Link>

              <div className="flex flex-col gap-2">
                <span className="text-muted-text text-[11px] font-bold uppercase tracking-widest">
                  Our HVAC Services
                </span>
                <div className="pl-3 border-l border-white/15 flex flex-col gap-2.5">
                  {services.slice(0, 6).map((service) => (
                    <Link
                      key={service.name}
                      href={service.href}
                      className={`text-sm hover:text-accent transition-colors ${pathname === service.href ? "text-accent font-bold" : "text-muted-text"
                        }`}
                    >
                      {service.name}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="text-sm text-accent hover:underline flex items-center gap-1"
                  >
                    <span>More Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <Link
                href="/about"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/about" ? "text-accent font-bold" : ""
                  }`}
              >
                About Us
              </Link>

              <Link
                href="/service-areas"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/service-areas" ? "text-accent font-bold" : ""
                  }`}
              >
                Service Areas
              </Link>

              <Link
                href="/reviews"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/reviews" ? "text-accent font-bold" : ""
                  }`}
              >
                Reviews
              </Link>

              <Link
                href="/financing"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/financing" ? "text-accent font-bold" : ""
                  }`}
              >
                Financing
              </Link>

              <Link
                href="/contact"
                className={`pb-2 border-b border-white/5 hover:text-accent transition-colors ${pathname === "/contact" ? "text-accent font-bold" : ""
                  }`}
              >
                Contact
              </Link>
            </nav>

            <div className="mt-auto pt-8 flex flex-col gap-3.5">
              <a
                href="tel:+19125236122"
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-secondary to-accent text-white font-extrabold py-3.5 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-sm"
              >
                <Phone className="w-4 h-4 fill-current text-white animate-pulse" />
                <span>Call (912) 523-6122</span>
              </a>
              <Link
                href="/contact"
                className="w-full text-center bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
              >
                Request Free Estimate
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
