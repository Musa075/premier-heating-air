import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Wrench, Phone, Calendar, ArrowLeft, ShieldCheck, Check, Clock, HelpCircle } from "lucide-react";
import ServiceHero from "@/components/services/ServiceHero";

interface ServiceData {
  title: string;
  sub: string;
  intro: string;
  bulletsTitle: string;
  bullets: string[];
  processTitle: string;
  processSteps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

const serviceRegistry: Record<string, ServiceData> = {
  "ac-repair": {
    title: "Air Conditioner Repair Services",
    sub: "Professional Cooling Diagnostics & Same-Day Repair in Glenwood, GA",
    intro: "A broken air conditioning unit during Georgia’s humid summer is more than an inconvenience—it can quickly become a safety concern. At Premier Heating & Air, we provide rapid-response central AC repair and ductless mini-split troubleshooting. Our local contractors isolate electrical failures, repair refrigerant leaks, fix blower fans, and replace faulty capacitors to get cold air flowing back into your home immediately.",
    bulletsTitle: "Common Air Conditioner Repairs We Handle:",
    bullets: [
      "Refrigerant leak detection & R-410A/R-22 recharging",
      "Compressor diagnostics & contactor replacement",
      "Evaporator and condenser coil cleaning and repair",
      "Blower motor troubleshooting & fan blade balancing",
      "Condensate drain line clearing & pump installation",
      "Thermostat troubleshooting and smart upgrades",
    ],
    processTitle: "Our 3-Step Cooling Repair Process",
    processSteps: [
      { title: "Diagnostic Assessment", desc: "Our tech tests system pressures, electrical contacts, airflow rates, and thermostat signals." },
      { title: "Upfront Fixed Quote", desc: "We explain exactly what parts failed and write a complete flat-rate estimate before work begins." },
      { title: "Restored Comfort", desc: "We complete the repair on-site using premium replacement parts and test the system's cooling output." },
    ],
    faqs: [
      { q: "Why is my AC blowing warm air?", a: "This can be caused by a dirty air filter, low refrigerant due to a leak, a failed compressor capacitor, or a clogged outdoor unit. Shut the unit off and schedule a diagnostic to prevent compressor burnout." },
      { q: "How much does a diagnostic call cost?", a: "We provide upfront transparent diagnostic fees. If you choose to proceed with our proposed repair, we roll the diagnostic fee directly into the repair cost so you only pay for the solution." },
    ],
  },
  "ac-installation": {
    title: "Air Conditioner Installation",
    sub: "High-Efficiency Central Cooling & Ductless Setup",
    intro: "Upgrading your cooling system is a significant investment that pays off in lower energy bills and superior home comfort. We install cutting-edge, high-SEER2 central air systems and ductless mini-split options from leading brands. Our technicians calculate load requirements specifically for your home's square footage, ductwork layout, and insulation thickness to ensure your new AC runs perfectly.",
    bulletsTitle: "Why Choose Premier for New AC Installations:",
    bullets: [
      "Precise residential load calculations for optimal sizing",
      "High-SEER2 energy efficient systems that slash power bills",
      "Flawless ductwork calibration and register balancing",
      "Ductless mini-split setups for targeted zone cooling",
      "Flexible financing options to fit your monthly budget",
      "Full manufacturer warranties plus our labor guarantee",
    ],
    processTitle: "How We Handle New AC Setup",
    processSteps: [
      { title: "Home Load Calculation", desc: "We calculate heat transfer rates to ensure your new system is neither oversized nor undersized." },
      { title: "Precision Installation", desc: "Our crew removes the old system, runs new copper lines, mounts the pad, and balances airflow." },
      { title: "Efficiency Testing", desc: "We charge the system to factory specs, verify static pressures, and walk you through thermostat controls." },
    ],
    faqs: [
      { q: "How long does a new AC installation take?", a: "A standard changeout of an outdoor condenser and indoor coil takes between 4 to 8 hours. If extensive ductwork modification is needed, it may take 1 to 2 days." },
      { q: "What is SEER2 and what rating should I choose?", a: "SEER2 represents modern cooling efficiency. Standard units start around 14.3 SEER2, but upgrading to 16+ SEER2 can reduce your cooling bills by up to 20-30%." },
    ],
  },
  "ac-replacement": {
    title: "Air Conditioner Replacement",
    sub: "Upgrade Your Outdated Cooling System to Modern SEER2 Standards",
    intro: "If your current cooling system is over 10-12 years old, requires frequent repairs, or struggles to keep up with Georgia summers, it is likely time for a replacement. Premier Heating & Air offers seamless air conditioning replacements. We remove your aging unit and install a quiet, eco-friendly system that delivers uniform cooling while using significantly less electricity.",
    bulletsTitle: "Indicators Your AC Needs Replacement:",
    bullets: [
      "The system is more than 12-15 years old",
      "Repair costs exceed 50% of the price of a new unit",
      "The compressor is failing or there is a major refrigerant leak",
      "Your electric bills continue to spike despite repairs",
      "Frequent humidity issues and uneven room temperatures",
    ],
    processTitle: "Our AC Replacement Workflow",
    processSteps: [
      { title: "Replacement Consultation", desc: "We evaluate your current system's weaknesses and recommend optimal replacement candidates." },
      { title: "Eco-Friendly Disposal", desc: "We reclaim old refrigerant safely, remove the old unit, and prepare the site for new equipment." },
      { title: "Post-Install Verification", desc: "We perform a thorough startup checklist to ensure the replacement achieves peak manufacturer specs." },
    ],
    faqs: [
      { q: "Do you offer financing for replacement systems?", a: "Yes, we offer flexible financing plans. We also help you check if your new system qualifies for local power company utility rebates." },
      { q: "Can I replace just the outdoor AC condenser?", a: "We strongly advise replacing both the outdoor condenser and indoor evaporator coil together. Mismatched components reduce efficiency and can void manufacturer warranties." },
    ],
  },
  "heating-repair": {
    title: "Heating Repair Services",
    sub: "Same-Day Heating Diagnostics & Fast Heat Restoration",
    intro: "While Georgia is known for warm weather, winter nights in Glenwood can drop below freezing. If your heating fails, Premier is ready to help. We troubleshoot all types of heating equipment including gas furnaces, electric air handlers, heat pumps, and thermostats. Our trucks carry common replacement parts, allowing us to restore your heating on our very first visit.",
    bulletsTitle: "Heating Repairs We Resolve Daily:",
    bullets: [
      "Furnace blower motor and capacitor replacement",
      "Igniter and flame sensor cleaning or replacement",
      "Faulty heat pump reversing valve diagnostics",
      "Cracked heat exchanger safety inspections",
      "Thermostat wire repair and component calibration",
      "Restricted airflow diagnostics and duct repair",
    ],
    processTitle: "Our Safe Heating Repair Process",
    processSteps: [
      { title: "Safety Inspection", desc: "We check gas connections, electrical switches, and heat exchangers to ensure safe operation." },
      { title: "Component Troubleshooting", desc: "We trace electrical signals and test airflow pressures to isolate the exact point of failure." },
      { title: "Restoration & Testing", desc: "We swap the broken component, test combustion efficiency, and verify heat rise through the home." },
    ],
    faqs: [
      { q: "Why is my furnace blowing cold air?", a: "This can be caused by a dirty air filter blocking airflow, a dirty flame sensor failing to detect ignition, or a faulty blower motor. Call us to inspect the unit safely." },
      { q: "How do I check if my heating issue is just the thermostat?", a: "Ensure your thermostat is set to 'Heat' and the fan is on 'Auto'. Try raising the temperature 3 degrees above the current room temperature to trigger the system." },
    ],
  },
  "heating-installation": {
    title: "Heating Installation Services",
    sub: "Professional Heating System & Furnace Sizing in Glenwood",
    intro: "Installing a new heating system requires precise calibration to guarantee safe, efficient operation. Whether you need a gas furnace, electric air handler, or high-efficiency heat pump, Premier Heating & Air provides elite installation services. We size and configure heating equipment to integrate perfectly with your existing duct system, ensuring quiet, reliable warmth.",
    bulletsTitle: "Our Heating Installation Offerings:",
    bullets: [
      "High-efficiency gas furnace setups (up to 96% AFUE)",
      "Electric furnace and air handler configurations",
      "Hybrid dual-fuel heating system installations",
      "Ductless mini-splits for additions and zone heating",
      "Smart thermostat integration for maximum control",
      "Safety checks for gas lines and ventilation pipes",
    ],
    processTitle: "Our Heating Installation Blueprint",
    processSteps: [
      { title: "System Selection", desc: "We evaluate your heating fuel source (gas or electric) and recommend the best efficiency level." },
      { title: "Precision Fitting", desc: "We secure gas lines, mount vents, hook up electrical runs, and connect the new furnace." },
      { title: "Combustion Analysis", desc: "We perform safety combustion tests to ensure no carbon monoxide or exhaust gases leak." },
    ],
    faqs: [
      { q: "What does AFUE mean for gas furnaces?", a: "AFUE (Annual Fuel Utilization Efficiency) measures how efficiently a furnace converts fuel into heat. A 90% AFUE furnace converts 90% of fuel into home heat, venting 10% as exhaust." },
      { q: "Should I choose gas or electric heating?", a: "Gas furnaces provide faster, hotter air but require gas line access. Electric systems or heat pumps are cleaner, safer, and highly efficient for temperate climates." },
    ],
  },
  "furnace-services": {
    title: "Furnace Repair & Services",
    sub: "Gas & Electric Furnace Maintenance, Safety Checks & Repairs",
    intro: "Furnaces are complex systems that use gas or high-voltage electricity to warm your home. Keeping them running safely requires specialized expertise. Premier Heating & Air provides complete furnace diagnostics, cleaning, and repairs. We focus heavily on safety, checking for cracked heat exchangers and verifying proper exhaust venting to protect your family from carbon monoxide leaks.",
    bulletsTitle: "Comprehensive Furnace Support:",
    bullets: [
      "Annual safety checks and furnace tune-ups",
      "Flame sensor cleaning and thermocouple replacement",
      "Blower wheel cleaning and motor lubrication",
      "Heat exchanger inspection for cracks or corrosion",
      "Gas valve testing and pilot light repairs",
      "Vent pipe ventilation drafts checks",
    ],
    processTitle: "Our Furnace Service Walkthrough",
    processSteps: [
      { title: "Visual Safety Audit", desc: "We inspect the integrity of the cabinet, venting layout, and gas lines for signs of wear." },
      { title: "Performance Diagnostics", desc: "We test ignition sequences, check draft inducer motors, and measure heat rise." },
      { title: "Safety Calibration", desc: "We test safety limit switches and clean burners to guarantee carbon-monoxide-free heating." },
    ],
    faqs: [
      { q: "How often should my furnace be serviced?", a: "You should schedule a furnace inspection once a year, ideally in the autumn before you turn the heat on for the first time." },
      { q: "What causes a furnace flame sensor to fail?", a: "Over time, soot and carbon buildup coat the sensor probe, preventing it from detecting the flame, which causes the furnace to shut off after 5 seconds." },
    ],
  },
  "heat-pump-services": {
    title: "Heat Pump Installation & Repair",
    sub: "Year-Round Energy-Efficient Heating & Cooling Systems",
    intro: "Heat pumps are the modern standard for energy-efficient climate control, especially in temperate southern regions like Georgia. Because they transfer heat instead of creating it, they offer cooling in summer and heating in winter while keeping electricity consumption low. Premier installs, repairs, and tunes up advanced heat pump systems.",
    bulletsTitle: "Advantages of Modern Heat Pumps:",
    bullets: [
      "All-in-one system replaces both your AC and furnace",
      "Outstanding efficiency ratings reduce electricity bills",
      "Quiet operation and precise temperature control",
      "No gas line or combustion exhaust pipes required",
      "Qualifies for federal Tax Credits and local Georgia rebates",
    ],
    processTitle: "Our Heat Pump Service Approach",
    processSteps: [
      { title: "System Evaluation", desc: "We test refrigerant levels and verify the reversing valve changes cycle modes correctly." },
      { title: "Component Calibration", desc: "We optimize defroster boards, check auxiliary strip heaters, and clean outdoor coils." },
      { title: "Operational Test", desc: "We run the system in both heating and cooling modes to ensure seamless transitioning." },
    ],
    faqs: [
      { q: "How does a heat pump work in winter?", a: "Even in cold air, there is ambient heat. The heat pump absorbs this heat from outdoor air and transfers it inside. Auxiliary heating strips kick in only during freezing spikes." },
      { q: "Why is my heat pump's outdoor unit covered in frost?", a: "In winter, frost is normal. The unit enters a 'defrost mode' periodically to melt ice. If the unit remains caked in thick ice, call us to check for sensor or fan failures." },
    ],
  },
  "hvac-maintenance": {
    title: "HVAC Maintenance & Tune-Up Plans",
    sub: "Protect Your Equipment, Lower Utility Bills & Prevent Breakdowns",
    intro: "Your heating and cooling system is like a vehicle—it requires regular preventative care to run efficiently. Our HVAC maintenance services include multi-point checks, safety testing, and electrical adjustments. By joining our maintenance program, you extend your system's lifespan and ensure it is ready to handle Georgia’s extreme seasonal shifts.",
    bulletsTitle: "What is Checked During a Maintenance Visit:",
    bullets: [
      "Refrigerant level check and leak inspections",
      "Electrical contractor cleaning & loose wire tightening",
      "Condenser and evaporator coil visual inspections",
      "Thermostat check and battery replacement",
      "Condensate drain flushing to prevent water damage",
      "Safety control switch testing and burner adjustments",
    ],
    processTitle: "Our Seasonal Maintenance Schedule",
    processSteps: [
      { title: "Spring AC Tune-Up", desc: "We clean coils, verify cooling pressures, and prepare the compressor for summer heat." },
      { title: "Fall Furnace Tune-Up", desc: "We check gas valves, test burners, inspect vent drafts, and verify safe heat output." },
      { title: "Lifespan Reporting", desc: "We give you a report detailing system efficiency, operating status, and potential repair warnings." },
    ],
    faqs: [
      { q: "Do I really need HVAC maintenance twice a year?", a: "Yes. Air conditioners and furnaces face different operating stresses. Checking them before their respective peak seasons prevents major mid-season breakdowns." },
      { q: "Will maintenance lower my power bills?", a: "Absolutely. Dirty coils and clogged air filters force system motors to work harder, consuming up to 15-20% more electricity to achieve the same temperature." },
    ],
  },
  "indoor-air-quality": {
    title: "Indoor Air Quality Services",
    sub: "Whole-Home Filtration, UV Air Sterilizers & Humidity Control",
    intro: "Indoor air can be up to five times more polluted than outdoor air. Dust, pet dander, mold spores, and viruses circulate through your HVAC system constantly. Premier Heating & Air installs advanced indoor air quality (IAQ) solutions. We integrate whole-home air purifiers, germicidal UV lights, and dehumidification equipment directly into your duct system.",
    bulletsTitle: "Indoor Air Quality Solutions We Provide:",
    bullets: [
      "Whole-home HEPA air filtration system installation",
      "Germicidal UV-C light installations to eliminate bacteria & mold",
      "Whole-home dehumidifiers to control Georgia humidity",
      "Smart humidifiers to prevent dry winter air issues",
      "Carbon monoxide monitor placement and testing",
      "Custom ventilation system configuration",
    ],
    processTitle: "How We Improve Your Air",
    processSteps: [
      { title: "Air Quality Assessment", desc: "We evaluate your current filtration level, check for mold risks, and inspect duct hygiene." },
      { title: "Solution Selection", desc: "We recommend filters, UV lights, or dehumidifiers based on your family's health and comfort needs." },
      { title: "System Integration", desc: "We mount and wire the equipment inside your existing HVAC air handler or ductwork." },
    ],
    faqs: [
      { q: "How do UV lights improve air quality?", a: "UV-C germicidal lights are installed inside your air handler. They emit ultraviolet light that neutralizes mold spores, viruses, and bacteria before they circulate." },
      { q: "Do whole-house dehumidifiers work with my AC?", a: "Yes. While air conditioners naturally remove some humidity, Georgia summers can saturate the air. A whole-house dehumidifier runs alongside your AC to keep moisture at a comfortable 40-50%." },
    ],
  },
  "commercial-hvac": {
    title: "Commercial HVAC Services",
    sub: "Expert Cooling, Heating & Maintenance Contracts for Businesses",
    intro: "A broken heating or cooling system in a retail store, office, or commercial warehouse can halt business operations. Premier Heating & Air provides fast commercial HVAC dispatch. We specialize in light commercial rooftop units, packaged systems, split systems, and custom preventative maintenance agreements that protect your bottom line.",
    bulletsTitle: "Commercial HVAC Services We Offer:",
    bullets: [
      "Commercial rooftop HVAC package repairs and installations",
      "Multi-zone climate control setup and thermostat zoning",
      "Preventative maintenance contracts to minimize utility overheads",
      "Ductwork design and ventilation system modifications",
      "Commercial heat pump and boiler support",
      "Fast response dispatch to minimize operational disruptions",
    ],
    processTitle: "Our Commercial Support Strategy",
    processSteps: [
      { title: "Property Evaluation", desc: "We evaluate your commercial space's zoning, occupancy load, and ventilation requirements." },
      { title: "Scheduled Maintenance", desc: "We perform inspections during off-hours to prevent disrupting your customers or employees." },
      { title: "Rapid Diagnostic & Fix", desc: "If a system fails, our commercial dispatch gets a technician on-site with tools ready." },
    ],
    faqs: [
      { q: "What sizes of commercial HVAC do you service?", a: "We specialize in light commercial systems, servicing rooftop units and split systems ranging from 3 to 25 tons." },
      { q: "Do you offer custom maintenance contracts?", a: "Yes. We design custom preventative maintenance agreements based on your equipment age, runtime hours, and budget requirements." },
    ],
  },
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = serviceRegistry[slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <ServiceHero slug={slug} title={service.title} sub={service.sub} />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow orb */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-30">

        {/* Split Details & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 md:pt-20 items-start">
          {/* Main Details (1000+ words target description space) */}
          <div className="lg:col-span-8 text-left">
            {/* Intro paragraph */}
            <p className="text-sm sm:text-base text-muted-text leading-relaxed font-medium mb-10">
              {service.intro}
            </p>

            {/* Bullets List */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/5 mb-10">
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white mb-6">
                {service.bulletsTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-xs sm:text-sm text-white font-medium">
                    <Check className="w-4.5 h-4.5 text-accent flex-shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process Section */}
            <div className="mb-12">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-8">
                {service.processTitle}
              </h3>
              <div className="flex flex-col gap-6">
                {service.processSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center text-accent text-xs font-black flex-shrink-0 mt-1">
                      {idx + 1}
                    </div>
                    <div>
                      <span className="block text-sm sm:text-base font-extrabold text-white">
                        {step.title}
                      </span>
                      <span className="block text-xs sm:text-sm text-muted-text mt-1 font-medium leading-relaxed">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="border-t border-white/5 pt-10">
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-8">
                Service Frequently Asked Questions
              </h3>
              <div className="flex flex-col gap-4">
                {service.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#0A1931]/30 border border-white/5 flex flex-col gap-3"
                  >
                    <div className="flex items-start gap-3 text-left">
                      <HelpCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-bold text-white leading-snug">
                        {faq.q}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-text leading-relaxed pl-8.5 font-medium">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA Card */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="rounded-3xl glassmorphism p-6 sm:p-8 border border-white/5 glow-border flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-secondary/15 flex items-center justify-center text-accent mb-5">
                <Wrench className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-extrabold text-lg text-white mb-2 text-center">
                Request Diagnostic Visit
              </h3>
              <p className="text-xs text-muted-text text-center leading-relaxed mb-6">
                Fill out our contact request form or call direct to secure same-day HVAC diagnostic dispatch in Glenwood.
              </p>

              <a
                href="tel:+19125236122"
                className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-secondary to-accent text-white font-extrabold py-3.5 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider mb-3.5"
              >
                <Phone className="w-4 h-4 fill-current text-white animate-pulse" />
                <span>Call (912) 523-6122</span>
              </a>

              <Link
                href="/contact"
                className="w-full text-center bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-3.5 rounded-xl transition-colors text-xs uppercase tracking-wider"
              >
                Book Online
              </Link>

              <div className="border-t border-white/5 w-full mt-6 pt-5 flex flex-col gap-3.5 text-xs text-muted-text font-bold">
                <div className="flex items-center gap-2 justify-center">
                  <Clock className="w-4.5 h-4.5 text-accent animate-pulse" />
                  <span>24/7 Emergency Dispatch</span>
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <ShieldCheck className="w-4.5 h-4.5 text-green-400" />
                  <span>Georgia Licensed Contractors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
