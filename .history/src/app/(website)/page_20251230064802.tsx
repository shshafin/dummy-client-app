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
      2500
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#0A1D37] selection:bg-[#C5A059] selection:text-white overflow-x-hidden">
      {/* --- 1. NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Equações Razoáveis"
              width={120}
              height={40}
              className="object-contain w-auto h-12 md:h-16"
            />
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
                    "Our Clients",
                    "Quality Policy",
                    "Certificates",
                    "Code of Conduct",
                    "Contacts",
                  ]}
                />
                <DropdownMenu
                  title="Help Center"
                  items={[
                    "FAQ",
                    "Blog",
                    "White Paper",
                    "Work Legislation",
                    "Multimedia",
                  ]}
                />
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Action Buttons (Desktop) */}
          <div className="hidden sm:flex gap-2">
            <Button className="bg-[#0A1D37] hover:bg-[#C5A059] text-white text-[10px] font-bold px-4 h-9 uppercase">
              Request Workers
            </Button>
            <Button
              variant="outline"
              className="border-[#0A1D37] text-[#0A1D37] text-[10px] font-bold px-4 h-9 uppercase">
              Find Jobs
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-[#0A1D37]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white border-b shadow-xl lg:hidden z-40 p-6 flex flex-col gap-4">
              <MobileNavLink
                title="Employer"
                items={["Services", "Request Workers", "Specialization"]}
              />
              <MobileNavLink
                title="Job Seeker"
                items={[
                  "Job Offers",
                  "Job Seekers",
                  "Information",
                  "Workforce Contract",
                ]}
              />
              <MobileNavLink
                title="About Us"
                items={[
                  "About Company",
                  "Our People",
                  "Our Commitments",
                  "Contacts",
                ]}
              />
              <div className="flex flex-col gap-2 pt-4 border-t">
                <Button className="bg-[#0A1D37] w-full">REQUEST WORKERS</Button>
                <Button
                  variant="outline"
                  className="w-full border-[#0A1D37] text-[#0A1D37]">
                  FIND JOBS
                </Button>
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0">
            <div className="absolute inset-0 bg-[#0A1D37]/60 z-10" />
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
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-[#C5A059] text-white px-3 py-1 w-fit mb-4 font-bold text-[10px] md:text-xs tracking-widest uppercase shadow-lg">
            Capital Social: 250.000,00 €
          </motion.div>
          <h1 className="text-white text-3xl sm:text-4xl md:text-7xl font-bold max-w-3xl leading-[1.2] md:leading-[1.1] mb-8 drop-shadow-md uppercase">
            Building Bridges <br className="hidden md:block" />
            <span className="text-[#C5A059]">To Opportunity</span>
          </h1>
          <Button className="w-full sm:w-fit bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] text-white px-8 md:px-10 py-6 md:py-8 text-base md:text-lg rounded-none transition-all duration-300 font-bold border-2 border-[#8B1D23] uppercase">
            See Job Offers
          </Button>
        </div>
      </header>

      {/* --- 3. OVERLAPPING SERVICES --- */}
      <section className="relative z-30 -mt-10 md:-mt-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0 shadow-2xl overflow-hidden border-b-4 border-[#C5A059]">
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
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-start">
          <div>
            <h2 className="text-[#8B1D23] font-black uppercase tracking-widest text-xs mb-4">
              OUR WORKERS
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 text-[#0A1D37] leading-tight">
              Empower Your Business
            </h3>
            <div className="space-y-6">
              <EmpowerItem
                title="Tailored Solutions"
                text="Equações Razoáveis specializes in addressing the unique staffing needs."
              />
              <EmpowerItem
                title="Cost-Effective Options"
                text="Affordable solutions to combat labor shortages effectively."
              />
              <EmpowerItem
                title="European Reach"
                text="Unrestricted freedom to operate in the Schengen zone."
              />
            </div>
          </div>

          <div className="bg-slate-50 p-6 md:p-10 rounded-sm border-l-8 md:border-l-0 md:border-r-8 border-[#0A1D37]">
            <h3 className="text-xl md:text-2xl font-bold mb-8 border-b-2 border-[#C5A059] pb-4">
              Sectors of Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">
              <SectorItem
                icon={<Sprout />}
                label="Agriculture & Forestry"
              />
              <SectorItem
                icon={<Warehouse />}
                label="Warehouse & Logistics"
              />
              <SectorItem
                icon={<HardHat />}
                label="Construction Projects"
              />
              <SectorItem
                icon={<Factory />}
                label="Production & Manufacturing"
              />
              <SectorItem
                icon={<Utensils />}
                label="Hotel & Catering"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. CALL TO ACTION --- */}
      <section className="relative py-16 md:py-24 text-center overflow-hidden">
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
          <h2 className="text-2xl md:text-5xl font-bold mb-8 text-white leading-snug">
            Providing Workforce Solutions that <br />{" "}
            <span className="text-[#C5A059]">Empower Your Business</span>
          </h2>
          <Button
            size="lg"
            className="bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] rounded-none px-8 md:px-12 h-14 md:h-16 font-black text-sm md:text-lg shadow-xl uppercase">
            <Calendar className="mr-3" /> Schedule a Meeting
          </Button>
        </div>
      </section>

      {/* --- INFINITE LOGO SCROLL (Optimized for Mobile) --- */}
      <section className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="relative flex overflow-x-hidden">
          <div className="animate-infinite-scroll flex items-center">
            {[...clientLogos, ...clientLogos].map((logo, idx) => (
              <div
                key={idx}
                className="mx-6 md:mx-12 w-28 md:w-40 h-16 md:h-20 relative flex items-center justify-center grayscale opacity-50">
                <Image
                  src={logo.url}
                  alt={logo.name}
                  width={100}
                  height={50}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER (Responsive Grid) --- */}
      <footer className="bg-[#051121] text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-8">
          <div className="flex flex-col gap-4">
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={60}
              className="brightness-150 grayscale"
            />
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">
              NIF: 519138716 | Licence: 78201-R4
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#C5A059] text-xs uppercase">
              Head Office
            </h4>
            <p className="text-xs text-slate-400">
              Avenida Padre Alberto Neto, nº 19, Sintra, Portugal
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-[#C5A059] text-xs uppercase">
              Capital Social
            </h4>
            <p className="text-lg font-bold">250,000.00 €</p>
          </div>
          <div className="flex gap-4">
            <Facebook className="text-slate-400 hover:text-white cursor-pointer" />
            <Linkedin className="text-slate-400 hover:text-white cursor-pointer" />
          </div>
        </div>
        <p className="text-center text-[9px] text-slate-600 uppercase font-bold tracking-widest">
          © 2025 EQUAÇÕES RAZOÁVEIS LDA. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function DropdownMenu({ title, items }: any) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-[10px] font-black uppercase tracking-tighter hover:text-[#C5A059] bg-transparent">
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

function MobileNavLink({ title, items }: any) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b pb-2">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-xs font-black uppercase text-[#0A1D37]">
        {title} <span>{open ? "-" : "+"}</span>
      </button>
      {open && (
        <ul className="pl-4 pt-2 flex flex-col gap-2">
          {items.map((item: any) => (
            <li
              key={item}
              className="text-[10px] font-bold text-slate-500 uppercase">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ServiceCard({ title, desc, icon, dark = false }: any) {
  return (
    <div
      className={`p-8 md:p-10 ${
        dark ? "bg-[#0A1D37] text-white" : "bg-white text-[#0A1D37]"
      } border-b md:border-b-0 md:border-r border-slate-100 last:border-0 transition-all hover:bg-[#C5A059] hover:text-white group`}>
      <div className="mb-4 md:mb-6 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-base md:text-lg font-black mb-2 md:mb-4 uppercase tracking-tight leading-none">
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

function SectorItem({ icon, label }: any) {
  return (
    <div className="flex items-center gap-3 md:gap-4 group cursor-pointer border-b border-slate-200 pb-2 last:border-0">
      <div className="text-[#8B1D23] scale-75 md:scale-100">{icon}</div>
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-tight text-[#0A1D37]">
        {label}
      </span>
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
        <h4 className="font-bold text-base md:text-lg mb-1 leading-none uppercase">
          {title}
        </h4>
        <p className="text-slate-500 text-[10px] md:text-xs font-medium">
          {text}
        </p>
      </div>
    </div>
  );
}

function PerspectiveBox({ title, desc, icon }: any) {
  return (
    <div className="p-6 md:p-8 border border-slate-800 hover:border-[#C5A059] transition-all cursor-pointer group bg-slate-900/50">
      <div className="text-[#C5A059] mb-4">
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      <h4 className="font-bold mb-2 uppercase text-[10px] md:text-xs tracking-widest">
        {title}
      </h4>
      <p className="text-slate-500 text-[9px] md:text-[10px] leading-relaxed font-medium">
        {desc}
      </p>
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
