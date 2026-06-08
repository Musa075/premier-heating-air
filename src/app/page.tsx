import React from "react";
import HeroSection from "@/components/home/HeroSection";
import TrustBar from "@/components/home/TrustBar";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServiceAreas from "@/components/home/ServiceAreas";
import ProcessSection from "@/components/home/ProcessSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import MaintenancePlans from "@/components/home/MaintenancePlans";
import EmergencyCTA from "@/components/home/EmergencyCTA";
import FAQSection from "@/components/home/FAQSection";
import FinalConversion from "@/components/home/FinalConversion";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <ServiceAreas />
      <ProcessSection />
      <ReviewsSection />
      <MaintenancePlans />
      <EmergencyCTA />
      <FAQSection />
      <FinalConversion />
    </>
  );
}
