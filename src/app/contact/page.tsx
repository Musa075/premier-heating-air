"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, Calendar, CheckCircle2, AlertCircle, ShieldCheck } from "lucide-react";
import ContactHero from "@/components/contact/ContactHero";

interface FormInputs {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<FormInputs>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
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
    if (!subject.trim()) newErrors.subject = "Please enter a subject";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // reset form
      const form = e.target as HTMLFormElement;
      form.reset();
    }, 1200);
  };

  // Local Business Schema JSON-LD
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": "Premier Heating & Air",
    "image": "https://premierheatingandair.com/logo.png", // fallback placeholder
    "@id": "https://premierheatingandair.com/#organization",
    "url": "https://premierheatingandair.com",
    "telephone": "+19125236122",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2025 White Spring Rd",
      "addressLocality": "Glenwood",
      "addressRegion": "GA",
      "postalCode": "30428",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.1793,
      "longitude": -82.6807
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://facebook.com",
      "https://instagram.com",
      "https://linkedin.com"
    ]
  };

  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <ContactHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Inject SEO Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        {/* Background decoration */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[450px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-30">

        {/* Info & Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 md:pt-20 items-stretch">
          {/* Info Side */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <h2 className="font-heading font-extrabold text-2xl text-white mb-6">
                Our Office Coordinates
              </h2>
              <p className="text-sm text-muted-text leading-relaxed font-medium mb-10">
                Stop by our Glenwood, GA office, or call our 24-hour service coordination desk. We dispatch technicians fully equipped to handle central AC, furnace, and heat pump repairs on-site.
              </p>
            </div>

            {/* Coordinates List */}
            <div className="flex flex-col gap-6 border-y border-white/5 py-8 my-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Phone Link
                  </span>
                  <a
                    href="tel:+19125236122"
                    className="block text-base sm:text-lg font-extrabold text-white hover:text-accent transition-colors"
                  >
                    (912) 523-6122
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-accent flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Office Address
                  </span>
                  <span className="block text-sm sm:text-base font-extrabold text-white">
                    2025 White Spring Rd, Glenwood, GA 30428
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-text uppercase tracking-wider">
                    Office Hours
                  </span>
                  <span className="block text-sm sm:text-base font-extrabold text-white">
                    Open 24 Hours / 7 Days a Week
                  </span>
                </div>
              </div>
            </div>

            {/* License credential highlight */}
            <div className="flex items-center gap-2 text-xs font-bold text-muted-text">
              <ShieldCheck className="w-4.5 h-4.5 text-green-400" />
              <span>Georgia HVAC License Holder</span>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl glassmorphism glow-border p-6 sm:p-8 flex flex-col justify-center min-h-[450px]">
              {isSubmitted ? (
                /* Success State */
                <div className="text-center py-8 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-white mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-muted-text max-w-sm mx-auto leading-relaxed">
                    Thank you. Your message has been routed to our Glenwood customer service team. We will reply to the email or phone number provided shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold px-6 py-3.5 rounded-xl transition-colors text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Form State */
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Your Name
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
                    <div className="flex flex-col">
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
                    <div className="flex flex-col">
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

                    {/* Subject */}
                    <div className="flex flex-col">
                      <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        name="subject"
                        placeholder="e.g. Schedule Maintenance, Quote Request"
                        className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.subject && (
                        <span className="text-[11px] text-red-400 font-bold flex items-center gap-1 mt-1.5">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                      Message Details
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder="Please type your message details here..."
                      className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-black py-4 px-4 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider mt-2.5 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="mt-16 text-left relative z-30">
          <h2 className="font-heading font-extrabold text-2xl text-white mb-6">
            Find Our Location
          </h2>
          <div className="rounded-3xl glassmorphism p-3 border border-white/10 shadow-2xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3372.380122098904!2d-82.770759!3d32.30164!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f0fae5cd47a5e7%3A0x2e949a80fb81602!2sPremier%20Heating%20%26%20Air!5e0!3m2!1sen!2s!4v1780730864185!5m2!1sen!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[350px] sm:h-[450px] rounded-2xl filter grayscale invert hue-rotate-180 brightness-[0.8] contrast-[1.2] opacity-85 hover:opacity-100 transition-all duration-300"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
