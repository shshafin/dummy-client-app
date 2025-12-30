// import DepartmentsSection from "@/components/modules/website/DepartmentsSection";
// import FactoryInsight from "@/components/modules/website/FactoryInsight";
// import FeaturedCollections from "@/components/modules/website/FeaturedCollections";
// import GlobalReach from "@/components/modules/website/GlobalReach";
// import HeroSection from "@/components/modules/website/HeroSection";
// import MissionQualitySection from "@/components/modules/website/MissionQualitySection";
// import PartnerCTA from "@/components/modules/website/PartnerCTA";
// import VisualShowcase from "@/components/modules/website/VisualShowcase";

// export default function HomePage() {
//   return (
//     <>
//       {/* The Hero Section (Banner) */}
//       <HeroSection />
//       <MissionQualitySection />
//       <DepartmentsSection />
//       <FeaturedCollections />
//       <VisualShowcase />
//       <FactoryInsight />
//       <GlobalReach />
//       <PartnerCTA />

//       {/* We will add more sections here next (Products, About, etc.) */}
//     </>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  Building2,
  HardHat,
  Sprout,
  Warehouse,
  Utensils,
  Factory,
  Settings,
  Calendar,
  Facebook,
  Linkedin,
  Globe,
  Shield,
  Scale,
  Heart,
  Lock,
  MessageSquare,
  FileText,
  Menu,
  X,
} from "lucide-react";

export default function LandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const heroImages = [
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070",
    "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070",
  ];

  const clientLogos = [
    {
      name: "Amazon",
      url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
    {
      name: "DHL",
      url: "https://upload.wikimedia.org/wikipedia/commons/b/b3/DHL_Logo.svg",
    },
    {
      name: "Maersk",
      url: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Maersk_Group_Logo.svg",
    },
    {
      name: "FedEx",
      url: "https://upload.wikimedia.org/wikipedia/commons/9/9d/FedEx_Express_logo.svg",
    },
    {
      name: "IKEA",
      url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg",
    },
    {
      name: "Bosch",
      url: "https://upload.wikimedia.org/wikipedia/commons/1/16/Bosch-logo.svg",
    },
  ];

  useEffect(() => {
    const interval = setInterval(
      () => setHeroIndex((prev) => (prev + 1) % heroImages.length),
      4000
    );
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-white font-sans text-[#0A1D37] selection:bg-[#C5A059] selection:text-white overflow-x-hidden">
      {/* --- 1. NAVBAR --- */}
      <nav className="sticky top-0 z-[100] w-full bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-2 md:py-3">
          {/* Logo */}
          <div className="flex items-center">
            <div className="relative w-16 h-16 md:w-20 md:h-20">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                <DropdownMenu
                  title="Employer"
                  items={["Services", "Request Workers", "Specialization"]}
                />
                <DropdownMenu
                  title="Job Seeker"
                  items={[
                    "Job Offers",
                    "Job Seekers",
                    "Information",
                    "Workforce Contract",
                  ]}
                />
                <DropdownMenu
                  title="About Us"
                  items={[
                    "About Company",
                    "Our People",
                    "Our Commitments",
                    "Contacts",
                  ]}
                />
                <DropdownMenu
                  title="Help Center"
                  items={["FAQ", "Blog", "White Paper", "Work Legislation"]}
                />
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Desktop Buttons & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex gap-2">
              <Button className="bg-[#0A1D37] hover:bg-[#C5A059] text-white text-[10px] font-bold px-4 h-9 uppercase">
                Request Workers
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-[#0A1D37]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-over Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full sm:w-80 bg-white z-[110] shadow-2xl p-6 lg:hidden overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-[#0A1D37]">MENU</span>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-6">
                <MobileNavItem
                  title="Employer"
                  items={["Services", "Request Workers", "Specialization"]}
                />
                <MobileNavItem
                  title="Job Seeker"
                  items={["Job Offers", "Job Seekers", "Information"]}
                />
                <MobileNavItem
                  title="About Us"
                  items={["About Company", "Our People", "Contacts"]}
                />
                <div className="pt-6 border-t space-y-3">
                  <Button className="w-full bg-[#0A1D37] text-white h-12 font-bold">
                    REQUEST WORKERS
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-[#0A1D37] text-[#0A1D37] h-12 font-bold">
                    FIND JOBS
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <header className="relative h-[500px] md:h-[650px] w-full overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0">
            <div className="absolute inset-0 bg-[#0A1D37]/65 z-10" />
            <Image
              src={heroImages[heroIndex]}
              alt="Hero"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-[#C5A059] text-white px-3 py-1 w-fit mb-4 font-bold text-[10px] md:text-xs tracking-widest uppercase">
            Capital Social: 250.000,00 €
          </motion.div>
          <h1 className="text-white text-3xl sm:text-5xl md:text-7xl font-bold max-w-4xl leading-[1.1] mb-8 drop-shadow-lg">
            BUILDING BRIDGES <br />
            <span className="text-[#C5A059]">TO OPPORTUNITY</span>
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="w-full sm:w-fit bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] text-white px-8 py-6 md:px-10 md:py-8 text-base md:text-lg rounded-none transition-all duration-300 font-bold border-2 border-[#8B1D23]">
              SEE JOB OFFERS
            </Button>
          </div>
        </div>
      </header>

      {/* --- 3. OVERLAPPING SERVICES --- */}
      <section className="relative z-30 -mt-10 md:-mt-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0 shadow-2xl overflow-hidden rounded-sm">
          <ServiceCard
            title="Temporary Work Staffing"
            desc="Offering flexible workforce solutions tailored to your business needs."
            icon={
              <UsersIcon className="w-10 h-10 md:w-12 md:h-12 text-[#C5A059]" />
            }
          />
          <ServiceCard
            title="Outsourcing"
            desc="Trust us to deliver reliable outsourcing solutions tailored to your objectives."
            icon={
              <Building2 className="w-10 h-10 md:w-12 md:h-12 text-[#C5A059]" />
            }
            dark
          />
          <ServiceCard
            title="International Recruitment"
            desc="Tap into our extensive network to source top talent from around the world."
            icon={
              <Globe className="w-10 h-10 md:w-12 md:h-12 text-[#C5A059]" />
            }
          />
        </div>
      </section>

      {/* --- 4 & 5. SECTORS --- */}
      <section className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <h2 className="text-[#8B1D23] font-black uppercase tracking-widest text-xs md:text-sm mb-4">
              OUR WORKERS
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 text-[#0A1D37]">
              Empower Your Business
            </h3>
            <div className="space-y-6">
              <EmpowerItem
                title="Tailored Solutions"
                text="Specializing in addressing the unique staffing needs of physically demanding sectors."
              />
              <EmpowerItem
                title="Cost-Effective"
                text="Providing genuine and affordable solutions to combat labor shortages."
              />
              <EmpowerItem
                title="European Reach"
                text="Unrestricted freedom to operate in the Schengen zone across Europe."
              />
              <EmpowerItem
                title="Client-Recommended"
                text="Driven by positive recommendations to deliver on short notice with high compliance."
              />
            </div>
          </div>

          <div className="bg-slate-50 p-6 md:p-10 rounded-sm border-r-4 md:border-r-8 border-[#0A1D37]">
            <h3 className="text-xl md:text-2xl font-bold mb-8 border-b-2 border-[#C5A059] pb-4">
              Sectors of Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <SectorItem
                icon={<Sprout size={20} />}
                label="Agriculture & Forestry"
              />
              <SectorItem
                icon={<Warehouse size={20} />}
                label="Logistics & Warehousing"
              />
              <SectorItem
                icon={<HardHat size={20} />}
                label="Civil Construction"
              />
              <SectorItem
                icon={<Factory size={20} />}
                label="Manufacturing"
              />
              <SectorItem
                icon={<Utensils size={20} />}
                label="Hospitality & Horeca"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. CTA SECTION --- */}
      <section className="relative py-20 md:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070"
            alt="Workforce"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0A1D37]/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-5xl font-bold mb-10 text-white leading-tight">
            Workforce Solutions that{" "}
            <span className="text-[#C5A059]">Empower Your Business</span>
          </h2>
          <Button
            size="lg"
            className="w-full sm:w-fit bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] rounded-none px-12 h-16 font-black text-lg shadow-xl uppercase">
            <Calendar className="mr-3" /> Schedule Meeting
          </Button>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#051121] text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-b border-slate-800 pb-12 mb-8">
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <div className="relative w-40 h-20 mb-4 brightness-125">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase">
              Licence: 78201-R4 • NIF: 519138716
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#C5A059] text-sm uppercase">
              Lisbon Office
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Avenida Padre Alberto Neto, 19
              <br />
              2635 346 Rio de Mouro
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#C5A059] transition-colors cursor-pointer">
              <Linkedin size={20} />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#8B1D23] transition-colors cursor-pointer">
              <Facebook size={20} />
            </div>
          </div>
        </div>
        <div className="text-center text-[9px] text-slate-600 font-bold tracking-widest uppercase">
          © 2025 EQUAÇÕES RAZOÁVEIS LDA. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}

// --- UPDATED SUBCOMPONENTS ---

function MobileNavItem({ title, items }: any) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full font-black text-[#0A1D37] uppercase text-sm">
        {title}
        <span className="text-[#C5A059]">{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && (
        <ul className="mt-4 space-y-3 pl-2">
          {items.map((item: any) => (
            <li
              key={item}
              className="text-xs font-bold text-slate-500 uppercase hover:text-[#8B1D23] transition-colors">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DropdownMenu({ title, items }: any) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-[10px] font-black uppercase tracking-tight hover:text-[#C5A059] bg-transparent">
        {title}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="w-56 p-4 bg-white border-t-4 border-[#8B1D23] shadow-2xl">
          {items.map((item: any) => (
            <li
              key={item}
              className="py-2 text-[11px] font-bold border-b border-slate-50 last:border-0 hover:text-[#8B1D23] cursor-pointer transition-colors uppercase">
              {item}
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function ServiceCard({ title, desc, icon, dark = false }: any) {
  return (
    <div
      className={`p-8 md:p-10 ${
        dark ? "bg-[#0A1D37] text-white" : "bg-white text-[#0A1D37]"
      } transition-all hover:bg-[#C5A059] hover:text-white group`}>
      <div className="mb-6 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-base md:text-lg font-black mb-4 uppercase leading-tight">
        {title}
      </h3>
      <p
        className={`text-[11px] md:text-xs leading-relaxed font-medium ${
          dark ? "text-slate-400" : "text-slate-500"
        } group-hover:text-white/80`}>
        {desc}
      </p>
    </div>
  );
}

function EmpowerItem({ title, text }: any) {
  return (
    <div className="flex gap-4">
      <CheckCircle2
        className="text-[#C5A059] shrink-0"
        size={20}
      />
      <div>
        <h4 className="font-bold text-base md:text-lg mb-1 leading-none">
          {title}
        </h4>
        <p className="text-slate-500 text-[11px] md:text-xs font-medium">
          {text}
        </p>
      </div>
    </div>
  );
}

function SectorItem({ icon, label }: any) {
  return (
    <div className="flex items-center gap-4 group cursor-pointer border-b border-slate-200 pb-3 last:border-0">
      <div className="text-[#8B1D23] group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-tight text-[#0A1D37]">
        {label}
      </span>
    </div>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}
