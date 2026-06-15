"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiVideoCamera, HiCloud, HiShieldCheck, HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface PremiumCardItem {
  id: number;
  title: string;
  premiumTitle: string;
  desc: string;
  image: string;
  secondaryImage: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  link: string;
}

const premiumCards: PremiumCardItem[] = [
  {
    id: 1,
    title: "Imou Sense™",
    premiumTitle: "AI Smart Guard",
    desc: "3K resolution with active headlights and siren alarms to scare off intruders.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&h=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&h=800&q=80",
    icon: HiVideoCamera,
    link: "/protect",
  },
  {
    id: 2,
    title: "Imou Cloud",
    premiumTitle: "Secure Cloud Vault",
    desc: "AES-256 military-grade encryption safeguards your recorded logs, 24/7.",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&h=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&h=800&q=80",
    icon: HiCloud,
    link: "/protect",
  },
  {
    id: 3,
    title: "Imou Core Tech",
    premiumTitle: "Connected Living",
    desc: "Instant notifications and smart integration with Alexa and Google Assistant.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&h=800&q=80",
    secondaryImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&h=800&q=80",
    icon: HiShieldCheck,
    link: "/protect",
  },
];

export default function PremiumTrendingCTA() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [clickedArrow, setClickedArrow] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % premiumCards.length);
    }, 3500); // Autoplay every 3.5 seconds
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handlePrevSlide = () => {
    setClickedArrow("left");
    setCurrentSlide((prev) => (prev === 0 ? premiumCards.length - 1 : prev - 1));
    setTimeout(() => setClickedArrow(null), 300);
  };

  const handleNextSlide = () => {
    setClickedArrow("right");
    setCurrentSlide((prev) => (prev + 1) % premiumCards.length);
    setTimeout(() => setClickedArrow(null), 300);
  };

  const isAnyCardHovered = hoveredIndex !== null;

  return (
    <section className="pt-10 sm:pt-14 pb-4 sm:pb-6 bg-white overflow-hidden relative border-t border-b border-gray-100">

      {/* Light subtle grid overlay & glowing light effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f3f4f6_1px,transparent_1px),linear-gradient(to_bottom,#f3f4f6_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-500/[0.01] rounded-full blur-[140px] pointer-events-none" />

      {/* Header section - slightly larger typography with compact margins */}
      <div className="max-w-4xl mx-auto text-center mb-6 sm:mb-8 px-4 relative z-10">
        <span className="text-[10px] sm:text-[11px] font-bold text-amber-500 uppercase tracking-widest block mb-1">
          Premium Ecosystem
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 tracking-tight mb-2 leading-tight">
          Smarter Technology for Better Living
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Imou delivers intelligent solutions that protect what matters and simplify everyday life.
        </p>
      </div>

      {/* Cards container */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative"
        onMouseLeave={() => setHoveredIndex(null)}
      >

        {/* Desktop View: 3 cards side-by-side with hover effects (visible on md and up) */}
        <div className="hidden md:flex flex-row gap-6 w-full items-stretch relative z-10">
          {premiumCards.map((item, idx) => {
            const isActive = hoveredIndex === idx;
            const isInactive = isAnyCardHovered && !isActive;
            const isDefault = !isAnyCardHovered;
            const Icon = item.icon;

            // Increased heights to give more length/aspect ratio to the images
            let cardStyleClass = "";
            if (isDefault) {
              cardStyleClass = "h-[240px] md:h-[440px] flex-none md:flex-1 scale-100 brightness-100 border-gray-100 shadow-gray-200/10 z-10";
            } else if (isActive) {
              cardStyleClass = "h-[280px] md:h-[440px] flex-none md:flex-[2.0] scale-[1.01] brightness-105 border-amber-500/40 shadow-amber-500/10 z-20";
            } else if (isInactive) {
              cardStyleClass = "h-[200px] md:h-[440px] flex-none md:flex-[0.8] scale-[0.99] brightness-[0.75] saturate-[0.85] border-gray-100 shadow-gray-200/20 z-10";
            }

            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                className={`relative rounded-[24px] overflow-hidden cursor-pointer transition-all duration-700 ease-out border shadow-lg ${cardStyleClass}`}
                style={{
                  transitionProperty: "transform, filter, border-color, box-shadow, flex, height",
                }}
              >
                {/* Background cinematic image */}
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={isActive ? item.secondaryImage : item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-[1200ms] ease-out"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    priority={idx === 0}
                  />
                  {/* Shading overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 z-10" />
                  <div className={`absolute inset-0 bg-amber-500/10 mix-blend-overlay transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                </div>

                {/* Center glowing animated icon */}
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                  <div className="relative flex items-center justify-center">

                    {/* Ring 1: Glowing blur backing */}
                    <div className={`absolute w-16 h-16 rounded-full bg-amber-500/20 blur-md transition-all duration-700 ${isActive
                        ? "scale-110 opacity-100 animate-pulse"
                        : "scale-90 opacity-40 animate-gentle-pulse"
                      }`} />

                    {/* Ring 2: Thin outline ring (Yellow/Amber line when unhovered) */}
                    <div className={`absolute w-12 h-12 rounded-full border transition-all duration-700 ${isActive
                        ? "scale-100 opacity-100 rotate-180 border-amber-500/30"
                        : "scale-85 opacity-55 border-amber-500/40 animate-gentle-pulse"
                      }`} style={{ transitionProperty: "transform, opacity, border-color" }} />

                    {/* Ring 3: Pulsing echo */}
                    <div className={`absolute w-16 h-16 rounded-full border-2 border-amber-500/20 transition-all duration-1000 ${isActive ? "opacity-100 animate-ping" : "opacity-0"
                      }`} />

                    {/* Central Icon container (Yellow/Amber line and icon when unhovered) */}
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-700 shadow-md ${isActive
                        ? "border-amber-400/50 text-amber-400 shadow-amber-500/20 bg-white/10 backdrop-blur-md scale-105"
                        : "border-amber-500/40 text-amber-500/90 bg-white/5 scale-95 animate-gentle-pulse"
                      }`}>
                      <Icon size={18} />
                    </div>

                  </div>
                </div>

                {/* Default Bottom Text Label (visible when unhovered) */}
                <div className={`absolute bottom-5 left-5 z-20 pointer-events-none transition-all duration-500 ${isActive ? "opacity-0 translate-y-2 animate-fade-out" : "opacity-100 translate-y-0"
                  }`}>
                  <span className="text-sm sm:text-base font-extrabold text-white tracking-tight drop-shadow-md">
                    {item.title}
                  </span>
                </div>

                {/* Hovered Glassmorphism Detail Card Overlay (bottom-left of hovered image) */}
                <div className={`absolute bottom-4 left-4 right-4 z-20 transition-all duration-700 ease-out ${isActive
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                    : "opacity-0 translate-y-4 scale-95 pointer-events-none"
                  }`}>
                  <div className="p-4 rounded-[22px] bg-black/[0.04] backdrop-blur-[1px] border border-white/[0.03] shadow-sm">

                    {/* Top small header with brand */}
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9px] tracking-[0.2em] font-extrabold text-amber-500 uppercase">
                        IMOU
                      </span>
                      <span className="text-[9px] tracking-wider text-white/40 uppercase font-medium">
                        PREMIUM
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-sm font-bold text-amber-400 tracking-tight leading-tight">
                      {item.premiumTitle}
                    </h3>

                    {/* Card Description */}
                    <p className="text-[10px] text-gray-300 leading-normal mt-1 font-medium">
                      {item.desc}
                    </p>

                    {/* Learn More Link */}
                    <Link
                      href={item.link}
                      className="inline-flex items-center gap-1.5 mt-2 text-[9px] font-black uppercase tracking-widest text-amber-400 hover:text-amber-300 transition-colors"
                    >
                      LEARN MORE <span className="text-xs">→</span>
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Mobile View: Slide one by one with autoplay and navigation arrows overlaying the image */}
        <div className="block md:hidden relative w-full">
          <div className="overflow-hidden w-full rounded-[24px]">
            <div 
              className="flex transition-transform duration-[1000ms] ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / premiumCards.length)}%)`,
                width: `${premiumCards.length * 100}%` 
              }}
            >
              {premiumCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={item.id} 
                    className="w-full px-2 shrink-0"
                    style={{ width: `${100 / premiumCards.length}%` }}
                  >
                    <div className="relative rounded-[24px] overflow-hidden border border-gray-100 shadow-lg h-[320px] w-full">
                      {/* Background image */}
                      <div className="absolute inset-0 w-full h-full">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                          sizes="100vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10 z-10" />
                      </div>

                      {/* Center glowing animated icon */}
                      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                        <div className="relative flex items-center justify-center">
                          <div className="absolute w-16 h-16 rounded-full bg-amber-500/20 blur-md scale-90 opacity-40 animate-gentle-pulse" />
                          <div className="absolute w-12 h-12 rounded-full border scale-85 opacity-55 border-amber-500/40 animate-gentle-pulse" />
                          <div className="w-11 h-11 rounded-full flex items-center justify-center border border-amber-500/40 text-amber-500/90 bg-white/5 scale-95 animate-gentle-pulse">
                            <Icon size={18} />
                          </div>
                        </div>
                      </div>

                      {/* Content Detail Card */}
                      <div className="absolute bottom-2.5 left-16 right-16 z-20">
                        <div className="p-1 px-1.5 rounded-lg bg-black/[0.04] backdrop-blur-[1px] border border-white/[0.03] shadow-sm">
                          <h3 className="text-[13px] font-bold text-amber-400 tracking-tight leading-tight">
                            {item.premiumTitle}
                          </h3>
                          <p className="text-[9px] text-gray-200/95 leading-tight mt-0.5 font-medium">
                            {item.desc}
                          </p>
                          <Link
                            href={item.link}
                            className="inline-flex items-center gap-1 mt-0.5 text-[9px] font-black uppercase tracking-widest text-amber-400"
                          >
                            LEARN MORE <span className="text-[10px]">→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Arrows overlaying the image - Simple Borderless Icons */}
          <button
            onClick={handlePrevSlide}
            className={`absolute left-3 top-[160px] -translate-y-1/2 z-30 transition-all duration-300 cursor-pointer ${
              clickedArrow === "left"
                ? "text-amber-500 scale-95"
                : "text-white/80 active:text-amber-500"
            }`}
            aria-label="Previous slide"
          >
            <HiChevronLeft size={36} />
          </button>
          <button
            onClick={handleNextSlide}
            className={`absolute right-3 top-[160px] -translate-y-1/2 z-30 transition-all duration-300 cursor-pointer ${
              clickedArrow === "right"
                ? "text-amber-500 scale-95"
                : "text-white/80 active:text-amber-500"
            }`}
            aria-label="Next slide"
          >
            <HiChevronRight size={36} />
          </button>
        </div>
      </div>
    </section>
  );
}
