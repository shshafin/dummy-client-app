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
import Link from "next/link";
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
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Users,
  Briefcase,
  Globe,
  Shield,
  Scale,
  Heart,
  Lock,
  Building,
  Calendar,
  Menu,
} from "lucide-react";

// --- COMPONENTS ---

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-900 rounded-md flex items-center justify-center text-white font-bold">
            ER
          </div>
          <span className="font-bold text-sm hidden md:block leading-tight text-blue-900">
            EQUAÇÕES <br /> RAZOÁVEIS
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Employer</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4">
                    <li>Services</li>
                    <li>Request Workers</li>
                    <li>Specialization</li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Job Seeker</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4">
                    <li>Job Offers</li>
                    <li>Job Seekers</li>
                    <li>Workforce Contract</li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>About Us</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4">
                    <li>Our People</li>
                    <li>Commitments</li>
                    <li>Quality Policy</li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Help Center</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4">
                    <li>FAQ</li>
                    <li>Blog</li>
                    <li>Work Legislation</li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="hidden sm:flex border-blue-800 text-blue-800">
            Find Jobs
          </Button>
          <Button className="bg-blue-800 hover:bg-blue-900 text-white">
            Request Workers
          </Button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const images = [
    "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80", // Construction
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80", // Warehouse
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80", // Agriculture
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      2000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}>
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <Badge className="mb-4 bg-blue-500 text-white border-none px-4 py-1">
          Capital Social: 250.000,00 €
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
          Building Bridges to Global Opportunities
        </h1>
        <p className="mt-6 text-xl text-gray-200 max-w-2xl">
          Equações Razoáveis: Your trusted partner for temporary work and human
          resources management.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
            See Job Offers
          </Button>
        </div>
      </div>
    </div>
  );
};

const Expertise = () => {
  const sectors = [
    "Agriculture & Gardening",
    "Warehouse & Logistics",
    "Civil Construction",
    "Production & Manufacturing",
    "Hotel & Catering",
    "Heavy Industry",
    "Industrial Cleaning",
  ];
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Sectors of Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((s) => (
            <div
              key={s}
              className="bg-white p-6 rounded-xl shadow-sm border hover:border-blue-500 transition-colors flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="font-semibold text-slate-700">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Values = () => {
  const values = [
    {
      title: "Professionalism",
      icon: <Briefcase className="w-8 h-8 text-blue-600" />,
      desc: "Upholding the highest standards of conduct.",
    },
    {
      title: "Integrity",
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      desc: "Acting with honesty and transparency.",
    },
    {
      title: "Equality",
      icon: <Users className="w-8 h-8 text-blue-600" />,
      desc: "Championing diversity and inclusion.",
    },
    {
      title: "Legality",
      icon: <Scale className="w-8 h-8 text-blue-600" />,
      desc: "Strict adherence to all legal regulations.",
    },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {values.map((v) => (
            <div
              key={v.title}
              className="text-center flex flex-col items-center">
              <div className="mb-4 p-4 bg-blue-50 rounded-full">{v.icon}</div>
              <h3 className="font-bold text-xl mb-2">{v.title}</h3>
              <p className="text-slate-600 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Services Area */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-t-4 border-t-blue-600">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                Temporary Work Staffing
              </h3>
              <p className="text-slate-600">
                Offering flexible workforce solutions tailored to your business
                needs.
              </p>
            </CardContent>
          </Card>
          <Card className="border-t-4 border-t-blue-600">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                Outsourcing
              </h3>
              <p className="text-slate-600">
                Trust us to deliver reliable solutions tailored to your
                objectives.
              </p>
            </CardContent>
          </Card>
          <Card className="border-t-4 border-t-blue-600">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold mb-3 text-blue-900">
                International Recruitment
              </h3>
              <p className="text-slate-600">
                Source top talent globally through our extensive network.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Expertise />

      {/* Empower Section */}
      <section className="bg-blue-900 py-16 px-6 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">
          Providing Workforce Solutions that Empower Your Business
        </h2>
        <Button
          size="lg"
          className="bg-white text-blue-900 hover:bg-slate-100 flex items-center gap-2 mx-auto">
          <Calendar className="w-5 h-5" /> Schedule a Meeting
        </Button>
      </section>

      <Values />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 border-b border-slate-800 pb-12">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              EQUAÇÕES RAZOÁVEIS
            </h3>
            <p className="text-sm">NIF: 519138716</p>
            <p className="text-sm">CAE: 78201-R4</p>
            <p className="mt-4">Sintra, Lisboa, Portugal</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Job Offers</li>
              <li>Legislation</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Certifications</h4>
            <p className="text-sm leading-relaxed">
              Licensed Temporary Employment Agency authorized to operate across
              the Schengen Zone.
            </p>
          </div>
        </div>
        <div className="text-center pt-8 text-xs italic">
          © 2025 EQUAÇÕES RAZOÁVEIS LDA. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
