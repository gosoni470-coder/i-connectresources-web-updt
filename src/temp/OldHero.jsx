"use client";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import ModernCapsuleCTA from "@/components/ModernCapsuleCTA";
// import { Play, Pause } from "lucide-react";
import {  Cpu, ShieldCheck, Rocket } from "lucide-react";
// Backgrounds
import backgroundImage01 from "../../public/shutterstock/Hero/Heromain.png";
import backgroundImage02 from "../../public/shutterstock/Hero/homeHero5.png";
import backgroundImage03 from "../../public/shutterstock/Hero/homeHero6.png";
// Partner Logos
import microsoftLogo from "../../public/logos/MicrosoftLogo.png";
import appianLogo from "../../public/logos/appianLogo.png";
import servicenowLogo from "../../public/logos/ServiceNowLogo.png";
import gluwareLogo from "../../public/logos/gluwareLogo.png";
import uipathLogo from "../../public/logos/UiPath-Logo.png";
const OldHero = () => {
  const [index, setIndex] = useState(0);
  const [curtainIndex, setCurtainIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [focusedCardIndex, setFocusedCardIndex] = useState(1);
  const intervalRef = useRef(null);
  const cardIntervalRef = useRef(null);
  const containerRef = useRef(null);
  const baseRef = useRef(null);
  const curtainRef = useRef(null);
  const slides = [
    { src: backgroundImage01, alt: "Hero Background 1" },
    { src: backgroundImage02, alt: "Hero Background 2" },
    { src: backgroundImage03, alt: "Hero Background 3" },
  ];
  const slideFeatures = [
    {
      title: "AI-Driven Automation",
      desc: "AI-driven efficiency, reduced manual effort.",
    },
    {
      title: "Security & Compliance",
      desc: "Built for regulated industries and growth-focused businesses.",
    },
    {
      title: "Digital Transformation",
      desc: "Modernize legacy IT systems with intelligent workflows.",
    },
    {
      title: "Proactive Managed Services",
      desc: "24/7 monitoring, predictable SLAs, continuous optimization.",
    },
    {
      title: "Operational Resilience",
      desc: "Reduce downtime, accelerate decision-making, scale with confidence.",
    },
    {
      title: "Platform Expertise",
      desc: "ServiceNow, Microsoft 365, UiPath, Atlassian Jira & others.",
    },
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
  const partners = [
    { name: "Microsoft", logo: microsoftLogo },
    { name: "ServiceNow", logo: servicenowLogo },
    { name: "UiPath", logo: uipathLogo },
    { name: "Gluware", logo: gluwareLogo },
    { name: "Appian", logo: appianLogo },
    // duplicates for seamless loop
    { name: "Microsoft", logo: microsoftLogo },
    { name: "ServiceNow", logo: servicenowLogo },
    { name: "UiPath", logo: uipathLogo },
    { name: "Gluware", logo: gluwareLogo },
    { name: "Appian", logo: appianLogo },
  ];
  /* ---------- Entrance Animations ---------- */
  useEffect(() => {
    const hasPlayed = sessionStorage.getItem("heroAnimationPlayed");

    if (hasPlayed) {
      // If already played in this session, make sure elements are visible immediately
      gsap.set(".reveal-inner", { y: "0%" });
      gsap.set(
        ".hero-sub-text, .partners-marquee, .right-content-box, .hero-cta",
        { opacity: 1, y: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(".reveal-inner", { y: "105%" });
      gsap.set(
        ".hero-sub-text, .partners-marquee, .right-content-box, .hero-cta",
        { opacity: 0, y: 20 },
      );

      const tl = gsap.timeline({ delay: 0.1 });

      tl.to(".hero-line-1 .reveal-inner, .hero-line-2 .reveal-inner", {
        y: "0%",
        duration: 1,
        stagger: 0.2,
        ease: "expo.out",
      })
        .to(".hero-sub-text", { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
        .to(".hero-cta", { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
        .to(
          ".partners-marquee",
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          "-=0.4",
        )
        .to(".right-content-box", { opacity: 1, y: 0, duration: 1 }, "-=0.8");
    }, containerRef);
    
    sessionStorage.setItem("heroAnimationPlayed", "true");
    
    return () => ctx.revert();
  }, []);

  /* ---------- Focused Card Rotation ---------- */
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

  /* ---------- Background & Dynamic Content Cycle ---------- */
  // const runTransition = (forcedIndex = null) => {
  //   if (isAnimating) return;
  //   setIsAnimating(true);

  //   const nextIndex =
  //     forcedIndex !== null ? forcedIndex : (index + 1) % slideFeatures.length;
  //   const nextImgIndex = nextIndex % slides.length;
  //   setCurtainIndex(nextImgIndex);
  //   const tl = gsap.timeline({
  //     onComplete: () => setIsAnimating(false),
  //   });
  //   tl.to(".feature-text", { opacity: 0, y: -10, duration: 0.35 });
  //   tl.call(() => setIndex(nextIndex));
  //   tl.fromTo(
  //     ".feature-text",
  //     { opacity: 0, y: 12 },
  //     { opacity: 1, y: 0, duration: 0.5 },
  //   );
  //   tl.set(
  //     curtainRef.current,
  //     { yPercent: 100, display: "block", opacity: 1 },
  //     "<-=0.5",
  //   );
  //   tl.to(
  //     curtainRef.current,
  //     { yPercent: 0, duration: 1.1, ease: "power3.inOut" },
  //     "<",
  //   );
  //   tl.to(curtainRef.current, {
  //     opacity: 0,
  //     duration: 0.3,
  //     onComplete: () => gsap.set(curtainRef.current, { display: "none" }),
  //   });
  // };

  useEffect(() => {
    if (isPlaying) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      intervalRef.current = setInterval(() => runTransition(), 5000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, index, isAnimating]);
  // useEffect(() => {
  //   const interval = setInterval(() => runTransition(), 5000);
  //   return () => clearInterval(interval);
  // }, [index, isAnimating]);
  return (
    <div
      ref={containerRef}
      className="relative min-h-[70svh] lg:min-h-screen w-full overflow-hidden bg-white flex items-center"
    >
      {/* ---------- Background Layers ---------- */}
      <div className="absolute inset-0 z-0">
        <div ref={baseRef} className="absolute inset-0">
          <Image
            src={slides[index % slides.length].src}
            alt="bg"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div
          ref={curtainRef}
          className="absolute inset-0 hidden"
          style={{ zIndex: 1 }}
        >
          <Image
            src={slides[curtainIndex].src}
            alt="bg-next"
            fill
            priority
            className="object-cover"
          />
        </div>
        {/* Mobile: full white overlay so text is readable without glass card */}
        <div className="absolute inset-0 bg-white/90 md:bg-transparent z-10" />
        {/* Desktop: directional gradient — left stays opaque, right fades to transparent */}
                <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to right, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255,0.85) 45%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0) 100%)' }} />
      </div>
      {/* ---------- Main Content Grid ---------- */}
      <main className="container relative z-30 grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 lg:gap-20 w-full items-center pt-28 pb-16 md:pt-24 md:pb-16 lg:pt-0 lg:pb-0 lg:min-h-screen lg:mt-20 xl:mt-10">
        {/* Left Side Container */}
        <div className="flex flex-col justify-center px-4 md:px-0 ">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl text-left font-regular heading-default leading-[1.1] mb-6 md:mb-8">
            <span className="hero-line-1 block overflow-hidden pb-1">
              <span className="reveal-inner block">Transform IT </span>
            </span>
            <span className="hero-line-2 block overflow-hidden pb-1">
              <span className="reveal-inner block">Intelligently</span>
            </span>
          </h1>
          <div className="hero-sub-text text-sm sm:text-base md:text-lg text-left leading-relaxed mb-8 md:mb-10 max-w-lg text-slate-600">
            <p>
              Turning IT into a future-ready, intelligent digital engine.
              AI-driven automation that modernizes systems and workflows.
            </p>
          </div>
          <div className="flex flex-col items-start w-fit hero-cta mb-10 md:mb-14">
            <ModernCapsuleCTA
              href="/contact#form"
              text="Schedule a Consultation"
            />
          </div>

          {/* --- PARTNERS INFINITE SCROLL --- */}
          <div className="partners-marquee w-full md:max-w-lg relative overflow-hidden mx-auto md:mx-0">
            <div className="flex w-max animate-marquee gap-8 md:gap-10 items-center">
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="shrink-0 opacity-50 hover:opacity-90 transition duration-300"
                >
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    height={32}
                    className="object-contain h-7 md:h-8 w-auto"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Glass Card Panel — hidden on mobile */}
        <div className="relative flex justify-center lg:justify-end items-center h-[380px] sm:h-[450px]">


            <div className="relative w-full max-w-md flex flex-col items-center">
              {stackedCards.map((cap, i) => {
                const isCenter = i === focusedCardIndex;
                return (
                  <div 
                    key={i} 
                    className="card-stack-enter w-full flex justify-center relative transition-all duration-500"
                    style={{
                      marginTop: i > 0 ? "-24px" : "0", 
                      zIndex: isCenter ? 20 : 10
                    }}
                  >
                    <div 
                      className={`relative w-full sm:w-[90%] p-5 sm:p-6 rounded-[2rem] backdrop-blur-xl border transition-all duration-500 ${
                        isCenter 
                          ? "bg-white/95 border-indigo-100 shadow-2xl scale-[1.05]" 
                          : "bg-white/60 border-white/50 shadow-lg scale-95 opacity-50 blur-[0.5px]"
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-5">
                        <div className={`shrink-0 w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-500 ${
                          isCenter ? 'bg-gradient-to-br from-indigo-500 to-blue-500 text-white shadow-md' : 'bg-slate-100/80 text-slate-400'
                        }`}>
                           <cap.icon size={22} strokeWidth={isCenter ? 2 : 1.5} />
                        </div>
                        <div className="flex flex-col pt-1">
                          <h3 className={`text-base sm:text-lg font-bold tracking-tight transition-all duration-500 ${isCenter ? 'text-slate-900' : 'text-slate-600'}`}>
                            {cap.title}
                          </h3>
                          <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed transition-all duration-500 ${isCenter ? 'text-slate-500' : 'text-slate-500'}`}>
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
        </main>
      {/* Tailwind Animation Config (Add to tailwind.config.ts) */}
    </div>
  );
};
export default OldHero;