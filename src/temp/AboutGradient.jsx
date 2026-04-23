"use client";
import React, { useLayoutEffect, useRef } from "react";
// import Link from "next/link";
import gsap from "gsap";
import { ChevronRight, Cpu, ShieldCheck, Rocket } from "lucide-react";
import ModernCapsuleCTA from "@/components/ModernCapsuleCTA";
export default function AboutGradient({
    headline,
    subHeadline,
    primaryCta,
    secondaryCta,
    heroBgImage,
}) {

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
        <section ref={container} className="relative min-h-[65vh] lg:min-h-[80vh] flex flex-col items-center justify-center bg-white overflow-hidden px-6 py-20">

            {/* ── Minimal Diagonal Gradient — Bright to Calm Blue ── */}
            <div className="absolute inset-0 z-0 overflow-hidden">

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
                {/* ── Top Hero Area ── */}
                <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 mx-auto w-full">

                    {/* Left Content */}
                    <div ref={contentRef} className="flex flex-col w-full max-w-9xl items-left justify-center text-left">
                        <h1 className="text-2xl md:text-4xl  font-regular heading-default leading-[1.2] w-full tracking-tight mb-8">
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
                        <p className="text-lmd md:text-lg font-light content-default max-w-5xl mb-12 leading-relaxed">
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
                    {/* Right Content - Modern Stacked Cards */}
                    <div className="relative flex justify-center lg:justify-end items-center">
                        <div ref={bgImageRef} className="relative w-full max-w-xl flex flex-col h-full items-center">
                            <img
                                src={heroBgImage?.src || heroBgImage}
                                alt="Centered Background"
                                className="w-full h-full rounded-lg shadow-xl mt-20"
                            />
                            {/* GRADIENT OVERLAY: White gradient only on the left half */}

                        </div>
                    </div>
                </div>
          

            {/* ── Bottom Trusted By Marquee ── */}


        </section>
    );
}