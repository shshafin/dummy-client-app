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
  NavigationMenuLink,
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
} from "lucide-react";

export default function LandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070",
    "https://images.unsplash.com/photo-1581092921461-7d6550531f90?q=80&w=2070",
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070",
  ];

  useEffect(() => {
    const interval = setInterval(
      () => setHeroIndex((prev) => (prev + 1) % heroImages.length),
      2000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#0A1D37]">
      {/* --- 1. NAVBAR --- */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
          <Image
            src="/logo.png"
            alt="Equações Razoáveis"
            width={140}
            height={60}
            className="object-contain"
          />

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
                    "About Equações Razoáveis",
                    "Our People",
                    "Our Commitments",
                    "Our Clients",
                    "Quality Policy",
                    "Certificates & Recognition",
                    "Code of Conduct",
                    "Contacts",
                  ]}
                />
                <DropdownMenu
                  title="Perspective & Help Center"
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

          <div className="flex gap-2">
            <Button className="bg-[#0A1D37] hover:bg-[#C5A059] text-white text-xs px-4">
              REQUEST WORKERS
            </Button>
            <Button
              variant="outline"
              className="border-[#0A1D37] text-[#0A1D37] text-xs px-4">
              FIND JOBS
            </Button>
          </div>
        </div>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <header className="relative h-[600px] w-full overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0">
            <div className="absolute inset-0 bg-black/60 z-10" />
            <Image
              src={heroImages[heroIndex]}
              alt="Hero Background"
              fill
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-20 max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
          <div className="bg-[#C5A059] text-white px-4 py-1 w-fit mb-6 font-bold text-sm tracking-widest uppercase">
            Share Capital: 250,000.00 Euros
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-bold max-w-3xl leading-tight mb-8">
            RELIABLE WORKFORCE <br />{" "}
            <span className="text-[#C5A059]">BEYOND BORDERS</span>
          </h1>
          <Button className="w-fit bg-[#8B1D23] hover:bg-[#0A1D37] text-white px-10 py-7 text-lg rounded-none transition-colors">
            SEE JOB OFFERS
          </Button>
        </div>
      </header>

      {/* --- 3. SERVICE AREA (OVERLAPPING) --- */}
      <section className="relative z-30 -mt-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-0 shadow-2xl">
          <ServiceCard
            title="Temporary Work Staffing"
            desc="Offering flexible workforce solutions tailored to your business needs."
            icon={<UsersIcon className="w-12 h-12 text-[#C5A059]" />}
          />
          <ServiceCard
            title="Outsourcing"
            desc="Trust us to deliver reliable outsourcing solutions tailored to your business objectives."
            icon={<Building2 className="w-12 h-12 text-[#C5A059]" />}
            dark
          />
          <ServiceCard
            title="International Recruitment"
            desc="Tap into our extensive network and expertise to source top talent from around the world."
            icon={<Globe className="w-12 h-12 text-[#C5A059]" />}
          />
        </div>
      </section>

      {/* --- 4 & 5. SECTORS & EMPOWERMENT --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-[#8B1D23] font-bold uppercase tracking-tighter mb-4">
              Empowering Businesses
            </h2>
            <h3 className="text-4xl font-bold mb-8 leading-snug">
              Our Workers Empower <br /> Your Enterprise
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

          <div className="bg-slate-50 p-10 border-l-4 border-[#C5A059]">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Settings className="text-[#8B1D23]" /> Sectors of Expertise
            </h3>
            <div className="grid gap-4">
              <SectorItem
                icon={<Sprout size={18} />}
                label="Agriculture, Forestry, Gardening"
              />
              <SectorItem
                icon={<Warehouse size={18} />}
                label="Warehouse Operatives and Lumpers"
              />
              <SectorItem
                icon={<HardHat size={18} />}
                label="Civil & Commercial Construction"
              />
              <SectorItem
                icon={<Factory size={18} />}
                label="Production & Manufacturing"
              />
              <SectorItem
                icon={<Utensils size={18} />}
                label="Hotel, Restaurants and Catering"
              />
              <SectorItem
                icon={<Settings size={18} />}
                label="Heavy Industry Activities"
              />
              <SectorItem
                icon={<Shield size={18} />}
                label="Recycling & Industrial Maintenance"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 6. SCHEDULE SECTION --- */}
      <section
        className="bg-fixed bg-cover bg-center py-20 text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069')",
          backgroundColor: "#0A1D37",
          backgroundBlendMode: "multiply",
        }}>
        <h2 className="text-4xl font-bold mb-8 max-w-3xl mx-auto px-6">
          Providing Workforce Solutions that Empower Your Business
        </h2>
        <Button
          size="lg"
          className="bg-[#8B1D23] hover:bg-[#C5A059] rounded-none px-10 h-14 font-bold">
          <Calendar className="mr-2" /> SCHEDULE A MEETING
        </Button>
      </section>

      {/* --- 7. VALUES SECTION --- */}
      <section className="py-24 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-16">Our Core Values</h2>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <ValueCard
            title="Professionalism"
            icon={<Shield />}
            text="Upholding the highest standards of conduct and expertise."
          />
          <ValueCard
            title="Integrity"
            icon={<Scale />}
            text="Acting with honesty, transparency, and ethical principles."
          />
          <ValueCard
            title="Equality"
            icon={<Heart />}
            text="Championing diversity, inclusion, and equal opportunities."
          />
          <ValueCard
            title="Legality"
            icon={<Lock />}
            text="Adhering strictly to all legal regulations and standards."
          />
          <ValueCard
            title="Urbanity"
            icon={<Globe />}
            text="Demonstrating respect and courtesy in all communications."
          />
          <ValueCard
            title="Confidentiality"
            icon={<MessageSquare />}
            text="Safeguarding sensitive information with strict privacy."
          />
        </div>
      </section>

      {/* --- 8 & 9. PERSPECTIVES & CUSTOMERS --- */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-12 border-l-4 border-[#C5A059] pl-6">
              Work Perspectives
            </h2>
            <div className="grid md:grid-cols-4 gap-8">
              <PerspectiveBox
                title="FAQ's"
                desc="Explore and discover answers to your questions and concerns."
                icon={<MessageSquare />}
              />
              <PerspectiveBox
                title="White Papers"
                desc="Articles for companies looking to engage with agencies abroad."
                icon={<FileText />}
              />
              <PerspectiveBox
                title="Blog"
                desc="Stay up to date with all news and job market developments."
                icon={<Settings />}
              />
              <PerspectiveBox
                title="Work Legislation"
                desc="Comprehensive list of labor laws for peace of mind."
                icon={<Scale />}
              />
            </div>
          </div>

          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-400 mb-8 uppercase tracking-widest">
              Our Clients
            </h2>
            <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all">
              {/* Dummy Infinite Loop simulation */}
              <Image
                src="/logo.png"
                alt="client"
                width={100}
                height={40}
              />
              <Image
                src="/logo.png"
                alt="client"
                width={100}
                height={40}
              />
              <Image
                src="/logo.png"
                alt="client"
                width={100}
                height={40}
              />
              <Image
                src="/logo.png"
                alt="client"
                width={100}
                height={40}
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 10 & 11. FOOTER --- */}
      <footer className="bg-[#0A1D37] text-white pt-20 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 border-b border-slate-700 pb-16 mb-8">
          <div className="col-span-1">
            <Image
              src="/logo.png"
              alt="Logo"
              width={160}
              height={70}
              className="brightness-200 mb-6"
            />
            <p className="text-sm text-slate-400 leading-relaxed italic">
              Empresa de Trabalho Temporário LDA. <br />
              Licence No: 78201-R4
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-[#C5A059]">Head Office</h4>
            <p className="text-sm text-slate-300">
              Avenida Padre Alberto Neto, nº 19, 2º dto
            </p>
            <p className="text-sm text-slate-300">
              2635 346 Rio de Mouro, Sintra
            </p>
            <p className="text-sm text-slate-300 mt-2 font-bold">
              Lisboa, Portugal
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-[#C5A059]">Quick Contact</h4>
            <p className="text-sm text-slate-300">NIF: 519138716</p>
            <p className="text-sm text-slate-300">Capital: 250,000.00 EUR</p>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-[#8B1D23] transition-colors cursor-pointer">
              <Facebook size={18} />
            </div>
            <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-[#8B1D23] transition-colors cursor-pointer">
              <Linkedin size={18} />
            </div>
          </div>
        </div>
        <div className="text-center text-xs text-slate-500">
          © 2025 EQUAÇÕES RAZOÁVEIS. All Rights Reserved. Created for Work
          Supply Global.
        </div>
      </footer>
    </div>
  );
}

// --- SMALLER COMPONENTS ---

function DropdownMenu({ title, items }: { title: string; items: string[] }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-[11px] font-bold uppercase hover:text-[#C5A059] bg-transparent">
        {title}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="w-64 p-4 bg-white border-t-2 border-[#C5A059]">
          {items.map((item) => (
            <li
              key={item}
              className="py-2 text-xs border-b border-slate-50 last:border-0 hover:text-[#8B1D23] cursor-pointer transition-colors uppercase font-medium">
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
      className={`p-10 ${
        dark ? "bg-[#0A1D37] text-white" : "bg-white text-[#0A1D37]"
      } border-r border-slate-100 last:border-0`}>
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p
        className={`text-sm leading-relaxed ${
          dark ? "text-slate-400" : "text-slate-600"
        }`}>
        {desc}
      </p>
    </div>
  );
}

function SectorItem({ icon, label }: any) {
  return (
    <div className="flex items-center gap-4 group cursor-pointer">
      <div className="p-2 bg-white rounded shadow-sm text-[#8B1D23] group-hover:bg-[#8B1D23] group-hover:text-white transition-all">
        {icon}
      </div>
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function EmpowerItem({ title, text }: any) {
  return (
    <div className="flex gap-4">
      <CheckCircle2
        className="text-[#C5A059] shrink-0"
        size={24}
      />
      <div>
        <h4 className="font-bold text-lg mb-1">{title}</h4>
        <p className="text-slate-600 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function ValueCard({ title, icon, text }: any) {
  return (
    <div className="p-8 hover:bg-slate-50 border border-slate-100 transition-all group">
      <div className="w-16 h-16 bg-[#0A1D37] rounded-full flex items-center justify-center text-[#C5A059] mx-auto mb-6 group-hover:scale-110 transition-transform">
        {React.cloneElement(icon as React.ReactElement, { size: 30 })}
      </div>
      <h4 className="font-bold text-lg mb-3 uppercase tracking-tighter">
        {title}
      </h4>
      <p className="text-slate-500 text-xs">{text}</p>
    </div>
  );
}

function PerspectiveBox({ title, desc, icon }: any) {
  return (
    <div className="p-6 border border-slate-800 hover:border-[#C5A059] transition-colors cursor-pointer">
      <div className="text-[#C5A059] mb-4">
        {React.cloneElement(icon as React.ReactElement, { size: 24 })}
      </div>
      <h4 className="font-bold mb-2 uppercase text-sm">{title}</h4>
      <p className="text-slate-400 text-[11px] leading-relaxed">{desc}</p>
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
