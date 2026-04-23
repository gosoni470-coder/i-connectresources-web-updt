"use client";
import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Cpu, ShieldCheck, Rocket } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ModernCapsuleCTA from "@/components/ModernCapsuleCTA";
// Partner Logos
import microsoftLogo from "../../public/logos/MicrosoftLogo.png";
import appianLogo from "../../public/logos/appianLogo.png";
import servicenowLogo from "../../public/logos/ServiceNowLogo.png";
import gluwareLogo from "../../public/logos/gluwareLogo.png";
import uipathLogo from "../../public/logos/UiPath-Logo.png";
const partners = [
  { name: "Microsoft", logo: microsoftLogo },
  { name: "ServiceNow", logo: servicenowLogo },
  { name: "UiPath", logo: uipathLogo },
  { name: "Gluware", logo: gluwareLogo },
  { name: "Appian", logo: appianLogo },
];

const stackedCards = [
  { 
    title: "Digital Transformation", 
    desc: "Modernize legacy IT systems with intelligent workflows.", 
    icon: Rocket 
  },
  { 
    title: "AI-Driven Automation", 
    desc: "AI-driven efficiency, drastically reducing manual effort.", 
    icon: Cpu 
  },
  { 
    title: "Security & Compliance", 
    desc: "Built for regulated industries and secure growth.", 
    icon: ShieldCheck 
  },
];

export default function HeroB2B() {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline();
      
      // Left side text reveal
      tl.from(".reveal-badge", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" })
        .from(".reveal-text", { y: 20, opacity: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, "-=0.6")
        .from(".reveal-btn", { y: 20, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.6");
        
      // Right side cards stack animation
      tl.from(".card-stack-enter", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.2)"
      }, "-=0.8");

      // Continuous floating animation
      gsap.to(".card-stack-enter", {
        y: "-=12",
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.4,
          from: "start"
        }
      });

      // Background Blobs animation
      gsap.to(".bg-blob", {
        x: "random(-40, 40)",
        y: "random(-40, 40)",
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 2
      });

      // Trusted by
      tl.from(".trusted-by-title", { opacity: 0, y: 10, duration: 0.6, ease: "power3.out" }, "-=0.5");
      tl.from(".trusted-by-marquee", { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" }, "-=0.4");

      // Infinite Marquee Logic
      const marquee = marqueeRef.current;
      if (marquee) {
        const marqueeContent = marquee.firstChild;
        const marqueeWidth = marqueeContent.offsetWidth;
        
        gsap.to(marqueeContent, {
          x: -(marqueeWidth / 2),
          duration: 30, // Adjust speed here
          ease: "none",
          repeat: -1
        });
      }
    },
    { scope: containerRef }
  );
  // Duplicate partners for loop
  const totalPartners = [...partners, ...partners];

  return (
    <section ref={containerRef} className="relative min-h-[90vh] lg:h-screen flex flex-col justify-center overflow-hidden bg-white">
      
      {/* ── Premium Wavy Gradient Background (matching screenshot) ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {/* Base gradient wash — deeper steel-blue to white */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(155,185,230,0.7) 0%, rgba(170,195,235,0.4) 25%, rgba(245,248,255,0.95) 50%, rgba(180,200,238,0.35) 75%, rgba(160,190,235,0.55) 100%)'
        }} />

        {/* SVG Layer 1 — Top-left organic waves */}
        <svg className="bg-blob absolute top-0 left-0 w-[65%] h-[70%]" viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M-50,0 C80,20 120,100 100,200 C80,300 180,280 200,350 C220,420 160,480 60,500 L-50,500 Z" fill="rgba(145,185,238,0.50)" />
          <path d="M-30,0 C100,40 160,130 140,230 C120,330 220,300 260,370 C300,440 200,500 100,500 L-30,500 Z" fill="rgba(160,195,240,0.35)" />
          <path d="M0,0 C130,50 180,150 160,260 C140,370 260,340 300,410 C340,480 240,520 140,520 L0,520 Z" fill="rgba(175,205,245,0.25)" />
          <path d="M-40,50 C60,70 90,160 80,240 C70,320 140,300 170,360 C200,420 120,460 40,470 L-40,470 Z" fill="rgba(135,175,232,0.40)" />
        </svg>

        {/* SVG Layer 2 — Bottom-right organic waves */}
        <svg className="bg-blob absolute bottom-0 right-0 w-[55%] h-[65%]" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M500,500 C400,480 380,400 400,300 C420,200 340,220 300,160 C260,100 340,40 440,20 L500,20 Z" fill="rgba(150,188,240,0.45)" />
          <path d="M520,500 C380,460 340,370 360,260 C380,150 290,180 250,110 C210,40 310,0 420,0 L520,0 Z" fill="rgba(165,198,242,0.32)" />
          <path d="M500,520 C360,490 320,390 340,280 C360,170 270,200 230,130 C190,60 290,-10 400,-20 L500,-20 Z" fill="rgba(178,208,248,0.22)" />
          <path d="M500,480 C420,460 400,380 420,310 C440,240 370,260 340,200 C310,140 370,80 450,50 L500,50 Z" fill="rgba(140,180,235,0.38)" />
        </svg>

        {/* SVG Layer 3 — Top-right corner accent blobs */}
        <svg className="bg-blob absolute top-0 right-0 w-[40%] h-[45%]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M400,0 C350,40 300,30 280,80 C260,130 310,170 350,200 C390,230 400,180 400,120 Z" fill="rgba(155,190,240,0.40)" />
          <path d="M400,0 C320,20 290,70 310,130 C330,190 380,210 400,170 Z" fill="rgba(168,200,245,0.30)" />
          <path d="M350,0 C310,30 280,80 300,140 C320,200 370,160 400,100 L400,0 Z" fill="rgba(148,185,238,0.35)" />
        </svg>

        {/* SVG Layer 4 — Bottom-left corner accent */}
        <svg className="bg-blob absolute bottom-0 left-0 w-[35%] h-[40%]" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,350 C50,310 40,260 70,230 C100,200 60,160 20,140 C-20,120 0,200 0,280 Z" fill="rgba(150,188,238,0.35)" />
          <path d="M0,350 C80,320 100,270 80,210 C60,150 20,170 0,220 Z" fill="rgba(162,195,242,0.26)" />
        </svg>

        {/* Radial white fade — creates the clean center area */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 65% 60% at 50% 50%, rgba(255,255,255,0.80) 0%, rgba(255,255,255,0.35) 50%, transparent 100%)'
        }} />

        {/* Subtle noise texture for depth */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px'
        }} />
      </div>

      <div className="flex-1 flex flex-col justify-center py-12 lg:py-0 relative z-10">
        {/* ── Top Hero Area ── */}
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center max-w-7xl mx-auto px-4 sm:px-6">
          
          {/* Left Content */}
          <div className="flex flex-col items-start pr-0 lg:pr-10">
            {/* <div className="reveal-badge inline-flex items-center gap-1 text-sm font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-default mb-4">
              Next-Gen IT Solutions
              <ChevronRight size={16} className="text-slate-400" />
            </div> */}

            <h1 className="reveal-text text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05] mb-6">
              Transform IT,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-500">
                Intelligently.
              </span>
            </h1>

            <p className="reveal-text text-base sm:text-lg text-slate-500 leading-relaxed max-w-lg mb-10 text-balance">
              Turning IT into a future-ready, intelligent digital engine. AI-driven automation that modernizes systems and workflows.
            </p>

            <div className="flex items-center gap-6 flex-wrap">
              <div className="reveal-btn">
                <ModernCapsuleCTA 
                  href="/contact#form" 
                  text="Schedule a Consultation" 
                />
              </div>
              {/* <Link 
                href="/services" 
                className="reveal-btn inline-flex items-center gap-1.5 text-base font-semibold text-slate-700 hover:text-slate-900 transition-colors group"
              >
                Explore Services
                <ChevronRight size={18} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
              </Link> */}
            </div>
          </div>

          {/* Right Content - Modern Stacked Cards */}
          <div className="relative flex justify-center lg:justify-end items-center h-[380px] sm:h-[450px]">
            
            {/* Subtle background lines */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] pointer-events-none -z-10">
               <div className="absolute inset-x-10 inset-y-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 19px, #6366f1 20px)" }} />
            </div>

            <div className="relative w-full max-w-md flex flex-col items-center">
              {stackedCards.map((cap, i) => {
                const isCenter = i === 1;
                return (
                  <div 
                    key={i} 
                    className="card-stack-enter w-full flex justify-center relative"
                    style={{
                      marginTop: i > 0 ? "-24px" : "0", 
                      zIndex: isCenter ? 20 : 10
                    }}
                  >
                    <div 
                      className={`relative w-full sm:w-[90%] p-5 sm:p-6 rounded-[2rem] backdrop-blur-xl border ${
                        isCenter 
                          ? "bg-white/95 border-indigo-100 shadow-2xl scale-[1.05]" 
                          : "bg-white/60 border-white/50 shadow-lg scale-95 opacity-50 blur-[0.5px]"
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <div className={`shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl ${
                          isCenter ? 'bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-md' : 'bg-slate-100/80 text-slate-400'
                        }`}>
                           <cap.icon size={22} strokeWidth={isCenter ? 2 : 1.5} />
                        </div>
                        <div className="flex flex-col pt-1">
                          <h3 className={`text-base sm:text-lg font-bold tracking-tight ${isCenter ? 'text-slate-900' : 'text-slate-600'}`}>
                            {cap.title}
                          </h3>
                          <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${isCenter ? 'text-slate-500' : 'text-slate-500'}`}>
                            {cap.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
          </div>
        </div>
      </div>

      {/* ── Bottom Trusted By Marquee ── */}
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 pb-12 relative z-10">
        {/* <h3 className="trusted-by-title text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-6 px-2">
          Trusted By
        </h3> */}
        
        <div 
          ref={marqueeRef}
          className="trusted-by-marquee relative w-full overflow-hidden py-4"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
          }}
        >
          <div className="flex w-max items-center gap-12 lg:gap-24 px-12">
            {totalPartners.map((partner, idx) => (
              <div 
                key={idx} 
                className="shrink-0 hover:opacity-100transition-all duration-500"
              >
                <div className="relative h-6 lg:h-9 w-24 lg:w-32">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}