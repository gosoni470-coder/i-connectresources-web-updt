"use client";
import React, { useEffect, useRef, useState } from "react";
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
export default function Hero3(){
    const [focusedCardIndex, setFocusedCardIndex] = useState(1);
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);
  const cardIntervalRef = useRef(null);
  useEffect(() => {
      cardIntervalRef.current = setInterval(() => {
        setFocusedCardIndex((prev) => (prev + 1) % stackedCards.length);
      }, 3000);
  
      return () => {
        if (cardIntervalRef.current) {
          clearInterval(cardIntervalRef.current);
        }
      };
    }, []);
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
      
      {/* ── Minimal Diagonal Gradient — Bright to Calm Blue ── */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">

        {/* Primary diagonal gradient — bright white-blue to soft sky-blue */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, #f2f6fb 0%, #eaf0f8 10%, #e1e9f5 20%, #d6e1f1 30%, #cbdaed 40%, #c0d2e8 50%, #b4c9e3 60%, #a8c0dd 70%, #9db7d8 80%, #93b8da 90%, #93b8da 100%)'
        }} />

        {/* SVG diagonal wave layer — gentle organic separation */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,0 L520,0 C420,90 360,220 400,360 C440,500 360,580 310,680 C260,780 190,840 0,900 Z" fill="rgba(240,244,250,0.15)" />
          <path d="M0,0 L660,0 C580,110 530,260 550,400 C570,540 480,640 420,740 C360,840 220,880 0,900 Z" fill="rgba(230,237,247,0.10)" />
        </svg>
        {/* SVG wave layer — bottom-right subtle depth */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M1440,900 L920,900 C1020,810 1080,680 1040,540 C1000,400 1080,320 1130,220 C1180,120 1250,60 1440,0 Z" fill="rgba(78,132,188,0.10)" />
          <path d="M1440,900 L800,900 C880,790 920,650 900,510 C880,370 960,270 1020,170 C1080,70 1200,20 1440,0 Z" fill="rgba(90,142,196,0.07)" />
        </svg>

        {/* Soft blob accent — top-left corner */}
        <svg className="bg-blob absolute top-0 left-0 w-[45%] h-[50%]" viewBox="0 0 500 450" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M-30,0 C70,30 110,120 90,220 C70,320 150,290 180,350 C210,410 140,450 50,450 L-30,450 Z" fill="rgba(235,242,250,0.20)" />
        </svg>

        {/* Soft blob accent — bottom-right corner */}
        <svg className="bg-blob absolute bottom-0 right-0 w-[40%] h-[45%]" viewBox="0 0 450 400" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M450,400 C380,370 360,280 380,200 C400,120 340,100 300,60 C260,20 320,-10 400,-20 L450,-20 Z" fill="rgba(70,120,175,0.10)" />
        </svg>

        {/* Gentle white veil over content area for readability */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 55% 50% at 40% 46%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 50%, transparent 100%)'
        }} />

        {/* Subtle noise for premium feel */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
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

            <h1 className="reveal-text text-4xl md:text-6xl  font-bold tracking-tight text-slate-900 leading-[1.05] mb-6">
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


            <div className="relative w-full max-w-md flex flex-col items-center">
              {stackedCards.map((cap, i) => {
                const isCenter = i === focusedCardIndex;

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