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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  CheckCircle2,
  Building2,
  HardHat,
  Sprout,
  Warehouse,
  Utensils,
  Factory,
  Settings,
  Info,
  Calendar,
  Facebook,
  Linkedin,
  Users,
  Globe,
} from "lucide-react";

export default function LandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const heroImages = [
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070",
    "https://images.unsplash.com/photo-1581092921461-7d6550531f90?q=80&w=2070",
    "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* --- 1. NAVBAR (AS PER IMAGE) --- */}
      <nav className="sticky top-0 z-50 w-full shadow-sm">
        {/* Top Dark Bar */}
        <div className="bg-[#0A1D37] text-white py-2 px-6 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between text-xs">
            <span>Capital Social: 250.000,00 €</span>
            <div className="flex gap-4">
              <span>NIF: 519138716</span>
              <span>Sintra, Portugal</span>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <div className="bg-white border-b py-4 px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={50}
              className="object-contain"
            />

            <div className="hidden lg:block">
              <NavigationMenu>
                <NavigationMenuList className="gap-2">
                  <NavItem
                    title="Employer"
                    items={["Services", "Request Workers", "Specialization"]}
                  />
                  <NavItem
                    title="Job Seeker"
                    items={["Job Offers", "Information", "Workforce Contract"]}
                  />
                  <NavItem
                    title="About Us"
                    items={["Our People", "Commitments", "Quality Policy"]}
                  />
                  <NavItem
                    title="Help Center"
                    items={["FAQ", "Blog", "Legislation"]}
                  />
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            <div className="flex gap-2">
              <Button className="bg-[#1D71B8] hover:bg-[#155a96] text-white text-xs">
                REQUEST WORKERS
              </Button>
              <Button
                variant="outline"
                className="border-[#1D71B8] text-[#1D71B8] text-xs">
                FIND JOBS
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- 2. HERO SECTION --- */}
      <header className="relative h-[550px] w-full overflow-hidden">
        {heroImages.map((img, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === heroIndex ? "opacity-100" : "opacity-0"
            }`}>
            <div className="absolute inset-0 bg-black/50 z-10" />
            <Image
              src={img}
              alt="Hero"
              fill
              className="object-cover"
            />
          </div>
        ))}
        <div className="relative z-20 max-w-7xl mx-auto h-full flex flex-col justify-center px-6">
          <h1 className="text-white text-5xl md:text-6xl font-bold max-w-2xl leading-tight">
            BUILDING BRIDGES <br /> TO OPPORTUNITY
          </h1>
          <Button className="mt-8 w-fit bg-[#1D71B8] px-8 py-6 rounded-none text-lg">
            SEE JOB OFFERS
          </Button>
        </div>

        {/* --- 3. OVERLAPPING SERVICE CARDS --- */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-30 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
            <ServiceCard
              title="Temporary Work Staffing"
              desc="Offering flexible workforce solutions tailored to your business needs."
              icon={<Users className="w-10 h-10 text-[#1D71B8]" />}
            />
            <ServiceCard
              title="Outsourcing"
              desc="Trust us to deliver reliable outsourcing solutions tailored to your objectives."
              icon={<Settings className="w-10 h-10 text-[#1D71B8]" />}
            />
            <ServiceCard
              title="International Recruitment"
              desc="Tap into our extensive network to source top talent from around the world."
              icon={<Globe className="w-10 h-10 text-[#1D71B8]" />}
            />
          </div>
        </div>
      </header>

      {/* --- 4. SECTORS & EMPOWER SECTION --- */}
      <section className="pt-48 pb-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">
              Our Service Area
            </h2>
            <h3 className="text-3xl font-bold text-[#0A1D37] mb-6">
              Our Workers Empower Businesses
            </h3>
            <div className="space-y-4">
              <BulletPoint
                title="Tailored Solutions"
                text="Equações Razoáveis specializes in addressing unique staffing needs."
              />
              <BulletPoint
                title="Cost-Effective Options"
                text="Affordable solutions to combat labor shortages."
              />
              <BulletPoint
                title="European Reach"
                text="Operating across the Schengen zone for support across Europe."
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#0A1D37] mb-8">
              Sectors of Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6">
              <SectorItem
                icon={<Sprout size={20} />}
                label="Agriculture & Landscaping"
              />
              <SectorItem
                icon={<Warehouse size={20} />}
                label="Warehouse & Logistics"
              />
              <SectorItem
                icon={<HardHat size={20} />}
                label="Civil Construction"
              />
              <SectorItem
                icon={<Factory size={20} />}
                label="Production & Manufacturing"
              />
              <SectorItem
                icon={<Utensils size={20} />}
                label="Hotel & Catering"
              />
              <SectorItem
                icon={<Settings size={20} />}
                label="Industrial Maintenance"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. CALL TO ACTION STRIP --- */}
      <div className="bg-[#1D71B8] py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <h2 className="text-white text-2xl font-bold text-center md:text-left">
            PROVIDING WORKFORCE SOLUTIONS THAT EMPOWER YOUR BUSINESS
          </h2>
          <Button
            variant="secondary"
            className="bg-white text-[#1D71B8] hover:bg-slate-100 font-bold">
            <Calendar className="mr-2" /> SCHEDULE MEETING
          </Button>
        </div>
      </div>

      {/* --- 6. OUR VALUES (AS PER IMAGE) --- */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <ValueCard
              name="Professionalism"
              role="Legality"
              img="https://i.pravatar.cc/150?u=1"
            />
            <ValueCard
              name="Integrity"
              role="Equality"
              img="https://i.pravatar.cc/150?u=2"
            />
            <ValueCard
              name="Confidentiality"
              role="Urbanity"
              img="https://i.pravatar.cc/150?u=3"
            />
          </div>
        </div>
      </section>

      {/* --- 7. FOOTER --- */}
      <footer className="bg-[#0A1D37] text-white pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1">
            <Image
              src="/logo.png"
              alt="Logo"
              width={180}
              height={60}
              className="brightness-200"
            />
            <p className="mt-6 text-slate-400 text-sm italic leading-relaxed">
              Equações Razoáveis LDA - Specialized in high-impact human resource
              solutions.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 underline decoration-[#1D71B8] underline-offset-8">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>About Us</li>
              <li>Our People</li>
              <li>Quality Policy</li>
              <li>Contacts</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 underline decoration-[#1D71B8] underline-offset-8">
              Perspectives
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>White Papers</li>
              <li>Work Legislation</li>
              <li>Blog</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div className="flex gap-4">
            <Facebook className="cursor-pointer hover:text-[#1D71B8]" />
            <Linkedin className="cursor-pointer hover:text-[#1D71B8]" />
          </div>
        </div>
        <div className="text-center border-t border-slate-700 pt-8 text-xs text-slate-500">
          © 2025 EQUAÇÕES RAZOÁVEIS EMPRESA DE TRABALHO TEMPORÁRIO LDA. NIF:
          519138716
        </div>
      </footer>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function NavItem({ title, items }: { title: string; items: string[] }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-xs font-semibold uppercase">
        {title}
      </NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="w-48 p-2">
          {items.map((item) => (
            <li
              key={item}
              className="p-2 hover:bg-slate-100 text-sm cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function ServiceCard({ title, desc, icon }: any) {
  return (
    <Card className="shadow-xl border-none p-4 rounded-none h-full bg-white hover:-translate-y-2 transition-transform">
      <CardContent className="flex flex-col items-center text-center pt-6">
        {icon}
        <h3 className="font-bold text-lg mt-4 mb-2">{title}</h3>
        <p className="text-slate-500 text-sm">{desc}</p>
      </CardContent>
    </Card>
  );
}

function SectorItem({ icon, label }: any) {
  return (
    <div className="flex items-center gap-3 text-slate-700">
      <div className="p-2 bg-blue-50 rounded text-[#1D71B8]">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

function BulletPoint({ title, text }: any) {
  return (
    <div className="flex gap-3">
      <CheckCircle2
        className="text-[#1D71B8] shrink-0"
        size={20}
      />
      <div>
        <p className="font-bold text-[#0A1D37] text-sm">{title}</p>
        <p className="text-slate-600 text-xs">{text}</p>
      </div>
    </div>
  );
}

function ValueCard({ name, role, img }: any) {
  return (
    <div className="bg-white p-8 shadow-sm text-center flex flex-col items-center border border-slate-100">
      <div className="relative w-24 h-24 mb-6">
        <Image
          src={img}
          alt={name}
          fill
          className="rounded-full object-cover grayscale"
        />
      </div>
      <h4 className="font-bold text-xl">{name}</h4>
      <p className="text-[#1D71B8] text-sm font-bold mb-4">{role}</p>
      <div className="flex text-yellow-400 gap-1 mb-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <Button
        variant="link"
        className="text-xs text-blue-600">
        Read More
      </Button>
    </div>
  );
}
