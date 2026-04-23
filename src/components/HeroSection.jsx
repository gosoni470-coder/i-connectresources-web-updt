"use client";
import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import ModernCapsuleCTA from "./ModernCapsuleCTA";
export default function CenteredHeroSection({
  headline,
  subHeadline,
  primaryCta,
  secondaryCta,
  heroBgImage,
}) {
  const container = useRef(null);
  const contentRef = useRef(null);
  const bgImageRef = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "expo.out", duration: 1.4 },
      });

      // Background fade and slight scale down for a "settling" feel
      tl.fromTo(
        bgImageRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2 },
      );

      // Text elements reveal from bottom
      tl.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.15 },
        "-=1.4",
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative min-h-[65vh] lg:min-h-[80vh] flex flex-col items-center justify-center bg-white overflow-hidden px-6 py-20"
    >
      {/* 🖼️ BACKGROUND LAYER */}
      <div ref={bgImageRef} className="absolute inset-0 z-0">
        <img
          src={heroBgImage?.src || heroBgImage}
          alt="Centered Background"
          className="w-full h-full object-cover"
        />
        {/* GRADIENT OVERLAY: White gradient only on the left half */}
        <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to right, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255,0.85) 45%, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0) 100%)' }} />
      </div>
      {/* CONTENT LAYER */}
      <div className="container relative z-10 w-full mx-auto  pt-10">
        <div ref={contentRef} className="flex flex-col items-left justify-center text-left">
          <h1 className="text-4xl md:text-5xl font-regular heading-default leading-[1.2] tracking-tight mb-8">
            {headline && typeof headline === "string"
              ? headline.split(" ").map((word, i) => (
                  <span key={i} className="inline-block">
                    {/* Highlighting the middle words for a premium balanced look */}
                    {i >= 1 && i <= 2 ? (
                      <span className="font-semibold">{word}</span>
                    ) : (
                      word
                    )}{" "}
                  </span>
                ))
              : headline}
          </h1>
          <p className="text-lg md:text-xl  font-light content-default max-w-3xl mb-12 leading-relaxed">
            {subHeadline}
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-start gap-8">
            {primaryCta?.href && (
              <ModernCapsuleCTA
                href={primaryCta.href}
                text={primaryCta.label}
              />
            )}
            {secondaryCta?.href && (
              <ModernCapsuleCTA
                theme="light"
                href={secondaryCta.href}
                text={secondaryCta.label}
              />
            )}
          </div>
        </div>
      </div>
      {/* Aesthetic Side Accents (Minimalist) */}
      {/* <div className="absolute left-10 top-1/2 -translate-y-1/2 h-32 w-px bg-slate-200 hidden xl:block" /> */}
      {/* <div className="absolute right-10 top-1/2 -translate-y-1/2 h-32 w-px bg-slate-200 hidden xl:block" /> */}
    </section>
  );
}