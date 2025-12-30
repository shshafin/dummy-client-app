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
  ChevronDown,
} from "lucide-react";

export default function LandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const heroImages = [
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070", // Warehouse
    "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070", // Construction
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070", // Meeting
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
      3000
    );
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-white font-sans text-[#0A1D37] selection:bg-[#C5A059] selection:text-white overflow-x-hidden">
      {/* --- 1. NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Equações Razoáveis"
              width={160}
              height={60}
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

          {/* Desktop Actions */}
          <div className="hidden sm:flex gap-2">
            <Button className="bg-[#0A1D37] hover:bg-[#C5A059] text-white text-[10px] font-bold px-4 h-9 uppercase">
              REQUEST WORKERS
            </Button>
            <Button
              variant="outline"
              className="border-[#0A1D37] text-[#0A1D37] text-[10px] font-bold px-4 h-9 uppercase">
              FIND JOBS
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-[#0A1D37]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-b overflow-hidden">
              <div className="flex flex-col p-4 space-y-4">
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
                    "Our Clients",
                    "Contacts",
                  ]}
                />
                <MobileNavLink
                  title="Help Center"
                  items={["FAQ", "Blog", "White Paper", "Legislation"]}
                />
                <div className="grid grid-cols-2 gap-2 pt-4">
                  <Button className="bg-[#0A1D37] text-[10px] py-6">
                    REQUEST WORKERS
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#0A1D37] text-[10px] py-6">
                    FIND JOBS
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <header className="relative h-[500px] md:h-[600px] lg:h-[700px] w-full overflow-hidden bg-black">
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
          <div className="bg-[#C5A059] text-white px-4 py-1 w-fit mb-4 font-bold text-[10px] md:text-xs tracking-widest uppercase shadow-lg">
            Capital Social: 250.000,00 €
          </div>
          {/* Responsive Text using Tailwind leading and text sizes */}
          <h1 className="text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-[1.2] md:leading-[1.1] mb-8 drop-shadow-md">
            BUILDING BRIDGES <br className="hidden md:block" />{" "}
            <span className="text-[#C5A059]">TO OPPORTUNITY</span>
          </h1>
          <Button className="w-full sm:w-fit bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] text-white px-10 py-7 text-lg rounded-none transition-all duration-300 font-bold border-2 border-[#8B1D23]">
            SEE JOB OFFERS
          </Button>
        </div>
      </header>

      {/* --- 3. OVERLAPPING SERVICES --- */}
      <section className="relative z-30 -mt-10 md:-mt-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0 shadow-2xl overflow-hidden border-b-4 border-[#C5A059]">
          <ServiceCard
            title="Temporary Work Staffing"
            desc="Offering flexible workforce solutions tailored to your business needs."
            icon={<UsersIcon className="w-12 h-12 text-[#C5A059]" />}
          />
          <ServiceCard
            title="Outsourcing"
            desc="Trust us to deliver reliable outsourcing solutions tailored to your objectives."
            icon={<Building2 className="w-12 h-12 text-[#C5A059]" />}
            dark
          />
          <ServiceCard
            title="International Recruitment"
            desc="Tap into our extensive network to source top talent from around the world."
            icon={<Globe className="w-12 h-12 text-[#C5A059]" />}
          />
        </div>
      </section>

      {/* --- 4 & 5. SECTORS --- */}
      <section className="py-16 md:py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <h2 className="text-[#8B1D23] font-black uppercase tracking-widest text-xs mb-4">
              OUR WORKERS
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 text-[#0A1D37]">
              Empower Your Business
            </h3>
            <div className="space-y-6">
              <EmpowerItem
                title="Tailored Solutions"
                text="Equações Razoáveis specializes in addressing the unique staffing needs of physically demanding sectors."
              />
              <EmpowerItem
                title="Cost-Effective Options"
                text="The agency provides genuine and affordable solutions to combat labor shortages."
              />
              <EmpowerItem
                title="European Reach"
                text="Unrestricted freedom to operate in the Schengen zone enables support for companies across Europe."
              />
              <EmpowerItem
                title="Client-Recommended"
                text="Our success is driven by positive recommendations to deliver on short notice with high compliance."
              />
            </div>
          </div>

          <div className="bg-slate-50 p-6 md:p-10 rounded-sm border-r-8 border-[#0A1D37]">
            <h3 className="text-xl md:text-2xl font-bold mb-8 border-b-2 border-[#C5A059] pb-4">
              Sectors of Expertise
            </h3>
            <div className="grid gap-5">
              <SectorItem
                icon={<Sprout />}
                label="Agriculture, Forestry, Gardening"
              />
              <SectorItem
                icon={<Warehouse />}
                label="Warehouse Operatives & Lumpers"
              />
              <SectorItem
                icon={<HardHat />}
                label="Civil & Commercial Construction"
              />
              <SectorItem
                icon={<Factory />}
                label="Production & Manufacturing"
              />
              <SectorItem
                icon={<Utensils />}
                label="Hotel, Restaurants & Catering"
              />
              <SectorItem
                icon={<Settings />}
                label="Heavy Industry & Recycling"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. CALL TO ACTION STRIP --- */}
      <section className="relative py-20 md:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070"
            alt="Workforce Solution"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0A1D37]/85" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-5xl font-bold mb-10 text-white leading-tight">
            Providing Workforce Solutions that{" "}
            <span className="text-[#C5A059]">Empower Your Business</span>
          </h2>
          <Button
            size="lg"
            className="w-full sm:w-fit bg-[#8B1D23] hover:bg-white hover:text-[#8B1D23] rounded-none px-12 h-16 font-black text-lg shadow-xl">
            <Calendar className="mr-3" /> SCHEDULE A MEETING
          </Button>
        </div>
      </section>

      {/* --- 7. VALUES SECTION --- */}
      <section className="py-16 md:py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-[#0A1D37]">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            <ValueCard
              title="Professionalism"
              icon={<Shield />}
              text="Upholding the highest standards of conduct."
            />
            <ValueCard
              title="Integrity"
              icon={<Scale />}
              text="Acting with honesty and ethical principles."
            />
            <ValueCard
              title="Equality"
              icon={<Heart />}
              text="Championing diversity and inclusion."
            />
            <ValueCard
              title="Legality"
              icon={<Lock />}
              text="Adhering strictly to all legal regulations."
            />
            <ValueCard
              title="Urbanity"
              icon={<Globe />}
              text="Demonstrating respect and courtesy."
            />
            <ValueCard
              title="Confidentiality"
              icon={<MessageSquare />}
              text="Safeguarding sensitive information."
            />
          </div>
        </div>
      </section>

      {/* --- 8. INFINITE LOGO SCROLL --- */}
      <section className="py-12 md:py-20 bg-white overflow-hidden border-y border-slate-100">
        <h2 className="text-center text-xs md:text-sm font-bold text-slate-400 uppercase tracking-[0.3em] mb-12 px-4">
          Trusted by Industry Leaders
        </h2>
        <div className="relative flex overflow-x-hidden">
          <div className="animate-infinite-scroll flex items-center">
            {[...clientLogos, ...clientLogos].map((logo, idx) => (
              <div
                key={idx}
                className="mx-6 md:mx-12 w-28 md:w-40 h-16 md:h-20 relative flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <Image
                  src={logo.url}
                  alt={logo.name}
                  width={120}
                  height={60}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 9. PERSPECTIVES --- */}
      <section className="py-16 md:py-24 px-6 bg-[#0A1D37] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 border-l-4 border-[#C5A059] pl-6">
            Work Perspectives
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <PerspectiveBox
              title="FAQ's"
              desc="Explore and discover answers to your questions."
              icon={<MessageSquare />}
            />
            <PerspectiveBox
              title="White Papers"
              desc="Insights for engaging with international agencies."
              icon={<FileText />}
            />
            <PerspectiveBox
              title="Blog"
              desc="Stay updated with news and market events."
              icon={<Settings />}
            />
            <PerspectiveBox
              title="Legislation"
              desc="Comprehensive list of European labor laws."
              icon={<Scale />}
            />
          </div>
        </div>
      </section>

      {/* --- 10. FOOTER --- */}
      <footer className="bg-[#051121] text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 md:pb-16 mb-8">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <Image
              src="/logo.png"
              alt="Logo"
              width={180}
              height={80}
              className="brightness-150 mb-6 h-12 w-auto"
            />
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              EQUAÇÕES RAZOÁVEIS LDA <br />
              Licence: 78201-R4 <br />
              NIF: 519138716
            </p>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-bold mb-6 text-[#C5A059] text-sm uppercase tracking-wider">
              Head Office
            </h4>
            <div className="text-xs text-slate-400 space-y-2">
              <p>Avenida Padre Alberto Neto, nº 19</p>
              <p>2635 346 Rio de Mouro, Sintra</p>
              <p className="text-white font-bold">Lisboa, Portugal</p>
            </div>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-bold mb-6 text-[#C5A059] text-sm uppercase tracking-wider">
              Financials
            </h4>
            <div className="text-xs text-slate-400">
              <p>Share Capital:</p>
              <p className="text-white text-lg font-bold">250,000.00 €</p>
            </div>
          </div>
          <div className="flex justify-center sm:justify-start gap-4 h-fit">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#8B1D23] transition-colors cursor-pointer">
              <Facebook size={18} />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#C5A059] transition-colors cursor-pointer">
              <Linkedin size={18} />
            </div>
          </div>
        </div>
        <div className="text-center text-[8px] md:text-[10px] text-slate-600 font-bold tracking-widest uppercase">
          © 2025 EQUAÇÕES RAZOÁVEIS EMPRESA DE TRABALHO TEMPORÁRIO LDA
        </div>
      </footer>
    </div>
  );
}

// --- SUBCOMPONENTS ---

function MobileNavLink({ title, items }: { title: string; items: string[] }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0 pb-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full text-xs font-bold uppercase py-2 text-[#0A1D37]">
        {title}{" "}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="pl-4 space-y-2 mt-2">
          {items.map((i) => (
            <li
              key={i}
              className="text-[10px] text-slate-500 uppercase font-medium">
              {i}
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

function ServiceCard({ title, desc, icon, dark = false }: any) {
  return (
    <div
      className={`p-8 md:p-10 ${
        dark ? "bg-[#0A1D37] text-white" : "bg-white text-[#0A1D37]"
      } transition-all hover:bg-[#C5A059] hover:text-white group border-b md:border-b-0 border-slate-100`}>
      <div className="mb-4 md:mb-6 group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-base md:text-lg font-black mb-2 md:mb-4 uppercase tracking-tight leading-none">
        {title}
      </h3>
      <p
        className={`text-[10px] md:text-xs leading-relaxed font-medium ${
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
      <div className="text-[#8B1D23] shrink-0">{icon}</div>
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
        className="text-[#C5A059] shrink-0 mt-1"
        size={20}
      />
      <div>
        <h4 className="font-bold text-base md:text-lg mb-1 leading-none uppercase">
          {title}
        </h4>
        <p className="text-slate-500 text-[10px] md:text-xs font-medium leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
}

function ValueCard({ title, icon, text }: any) {
  return (
    <Card className="rounded-none border-none shadow-sm hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6 md:p-8 text-center">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0A1D37] text-[#C5A059] flex items-center justify-center mx-auto mb-4 md:mb-6">
          {React.cloneElement(icon as React.ReactElement, { size: 20 })}
        </div>
        <h4 className="font-bold text-xs md:text-sm uppercase mb-2 md:mb-3 tracking-tighter">
          {title}
        </h4>
        <p className="text-slate-500 text-[9px] md:text-[11px] leading-relaxed">
          {text}
        </p>
      </CardContent>
    </Card>
  );
}

function PerspectiveBox({ title, desc, icon }: any) {
  return (
    <div className="p-6 md:p-8 border border-slate-800 hover:border-[#C5A059] transition-all cursor-pointer group bg-slate-900/50">
      <div className="text-[#C5A059] mb-4 group-hover:scale-110 transition-transform">
        {React.cloneElement(icon as React.ReactElement, { size: 20 })}
      </div>
      <h4 className="font-bold mb-2 uppercase text-xs tracking-widest leading-none">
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
