"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface ServiceHeroProps {
  slug: string;
  title: string;
  sub: string;
}

export default function ServiceHero({ slug, title, sub }: ServiceHeroProps) {
  return (
    <section className="relative w-full flex items-center justify-center py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#030712]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 opacity-50 w-full pointer-events-none">
        <Image
          src={`/images/services/${slug}.png`}
          alt={`${title} Background`}
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/50 via-[#030712]/80 to-[#030712]" />
      </div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-10" />

      {/* Ambient Lighting Orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/10 blur-[120px] pointer-events-none z-10 animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[120px] pointer-events-none z-10 animate-pulse duration-[4000ms]" />

      <div className="max-w-7xl mx-auto w-full relative z-20 text-left">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </Link>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight text-white max-w-4xl"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4 text-sm sm:text-lg text-accent font-semibold max-w-3xl leading-relaxed"
        >
          {sub}
        </motion.p>
      </div>
    </section>
  );
}
