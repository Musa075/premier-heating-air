"use client";

import React, { useState } from "react";
// Using clean custom validation to ensure zero dependency friction and keep component lean
import { Phone, Mail, MapPin, Clock, Calendar, CheckCircle2, AlertCircle } from "lucide-react";

interface FormInputs {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export default function FinalConversion() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<FormInputs>>({});

  const services = [
    "AC Repair",
    "AC Installation",
    "Heating Repair",
    "Furnace Service",
    "Heat Pump Service",
    "HVAC Maintenance",
    "Indoor Air Quality",
    "Commercial HVAC",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;

    const newErrors: Partial<FormInputs> = {};

    if (!name.trim()) newErrors.name = "Full name is required";
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[\d\s-()]{7,15}$/.test(phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!service) newErrors.service = "Please select a service option";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1931]/30 overflow-hidden border-t border-white/5">
      {/* Background glow orb */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Direct Info & Trust elements */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-accent bg-white/5 border border-white/10 px-3 py-1.5 rounded-full inline-block w-fit">
                Book Today
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white mt-4 tracking-tight leading-tight">
                Request Service <br />
                <span className="text-gradient">And Comfort Upgrades</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-text mt-4 leading-relaxed">
                Fill out our quick diagnostic request form, and one of our local Glenwood dispatch specialists will contact you within 15 minutes to confirm your scheduled visit.
              </p>
            </div>

            {/* Direct Info List */}
            <div className="my-10 flex flex-col gap-5 border-y border-white/5 py-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Call Direct
                  </span>
                  <a
                    href="tel:+19125236122"
                    className="block text-lg font-extrabold text-white hover:text-accent transition-colors"
                  >
                    (912) 523-6122
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Our Dispatch Office
                  </span>
                  <span className="block text-sm font-extrabold text-white">
                    2025 White Spring Rd, Glenwood, GA 30428
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Operating Hours
                  </span>
                  <span className="block text-sm font-extrabold text-white">
                    Open 24/7 for Emergency Dispatches
                  </span>
                </div>
              </div>
            </div>

            {/* Quick security notice */}
            <div className="text-xs text-muted-text font-medium leading-relaxed">
              * Your contact details are secure. We only share information with dispatched technicians to complete requested cooling or heating repairs.
            </div>
          </div>

          {/* Right Column: Quote Form Card */}
          <div className="lg:col-span-7">
            <div className="w-full rounded-3xl glassmorphism glow-border p-6 sm:p-8 relative overflow-hidden flex flex-col justify-center min-h-[450px]">
              {isSubmitted ? (
                /* Success State */
                <div className="text-center py-8 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400 mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-muted-text max-w-sm mx-auto leading-relaxed">
                    Thank you. Your diagnostic request has been submitted. A Glenwood HVAC dispatcher will call or text you shortly at the number provided.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold px-6 py-3 rounded-xl transition-colors text-xs"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                /* Form State */
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.name && (
                        <span className="text-[11px] text-red-400 font-bold flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="(912) 523-6122"
                        className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.phone && (
                        <span className="text-[11px] text-red-400 font-bold flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="john@example.com"
                        className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.email && (
                        <span className="text-[11px] text-red-400 font-bold flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Service selection */}
                    <div className="flex flex-col text-left">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-accent transition-colors appearance-none"
                        defaultValue=""
                      >
                        <option value="" disabled className="bg-[#0A1931] text-white/50">
                          Select service...
                        </option>
                        {services.map((item) => (
                          <option key={item} value={item} className="bg-[#0A1931] text-white">
                            {item}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span className="text-[11px] text-red-400 font-bold flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col text-left">
                    <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                      Message / Issue Details
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Please briefly describe your cooling/heating issue (e.g. AC unit is blowing warm air, need filter replacement estimate)..."
                      className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-black py-4 px-4 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider mt-2 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>Submit Diagnostic Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
