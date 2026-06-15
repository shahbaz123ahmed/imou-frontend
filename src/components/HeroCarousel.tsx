"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80",
    title: "Cell Go Solar",
    subtitle: "100% Wire-Free Smart Camera",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1522248720265-30f5c12850cf?auto=format&fit=crop&w=1600&q=80",
    title: "Cell Go Solar",
    subtitle: "100% Wire-Free Smart Camera",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=80",
    title: "Cell Go Solar",
    subtitle: "100% Wire-Free Smart Camera",
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Animation state triggers
  const [showImage, setShowImage] = useState(true);
  const [showText, setShowText] = useState(true);
  const [showButton, setShowButton] = useState(true);
  const [displayText, setDisplayText] = useState(heroSlides[0]);

  // Handle slide transitions sequentially
  useEffect(() => {
    // 1. Instantly hide content to initiate fade-out of previous slide
    setShowText(false);
    setShowButton(false);

    // 2. Fade in the new background image after a 300ms delay (allowing previous text to disappear)
    const imageTimer = setTimeout(() => {
      setShowImage(true);
    }, 300);

    // 3. Swap the active text and trigger the slide-up/fade-in animation from the bottom edge of the viewport
    const textTimer = setTimeout(() => {
      setDisplayText(heroSlides[activeSlide]);
      setShowText(true);
    }, 1000); // Triggered when new image has mostly faded in

    // 4. Stagger button animation (rise up from bottom) after the heading settles
    const buttonTimer = setTimeout(() => {
      setShowButton(true);
    }, 2300); // 1000ms start + 1200ms text animation duration + 100ms delay

    return () => {
      clearTimeout(imageTimer);
      clearTimeout(textTimer);
      clearTimeout(buttonTimer);
    };
  }, [activeSlide]);

  // Autoplay function - resets when slide index changes manually
  useEffect(() => {
    const autoplayTimer = setInterval(() => {
      handleNext();
    }, 7000); // 7s autoplay to allow full slow animation sequence and readability
    return () => clearInterval(autoplayTimer);
  }, [activeSlide]);

  const handlePrev = useCallback(() => {
    setShowImage(false);
    setActiveSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setShowImage(false);
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const handleDotClick = useCallback((index: number) => {
    if (index === activeSlide) return;
    setShowImage(false);
    setActiveSlide(index);
  }, [activeSlide]);

  return (
    <section className="hero relative w-full h-screen -mt-16 overflow-hidden bg-gray-950 group" id="hero-carousel">
      {/* Background Images Crossfade */}
      <div className="absolute inset-0 w-full h-full">
        {heroSlides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-[700ms] ease-in-out ${
                isActive && showImage ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
              {/* Overlay for readable text */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/40 to-black/60 z-10" />
            </div>
          );
        })}
      </div>

      {/* Staggered Content Overlay (Bottom-Left aligned) */}
      <div className="absolute inset-0 flex flex-col justify-end items-start z-20 pointer-events-none select-none px-8 sm:px-16 md:px-24 pb-20 sm:pb-28">
        {/* Title & Subtitle container - rises from very bottom edge of viewport */}
        <div
          className={`flex flex-col items-start text-left transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            showText
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-[80vh] pointer-events-none"
          }`}
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-4 drop-shadow-md">
            {displayText.title}
          </h1>
          <p className="text-lg sm:text-2xl md:text-3xl text-white/95 font-medium tracking-wide drop-shadow-sm">
            {displayText.subtitle}
          </p>
        </div>

        {/* Action Button - rises from the bottom of the screen after text settles */}
        <div className="mt-8">
          <button
            className={`px-8 py-3 bg-white hover:bg-gray-100 text-gray-950 font-bold rounded-full shadow-2xl cursor-pointer pointer-events-auto transition-all duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              showButton
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-[50vh] pointer-events-none"
            }`}
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Prev / Next controls */}
      <button
        onClick={handlePrev}
        className="absolute left-0 top-0 bottom-0 w-16 z-30 flex items-center justify-center bg-transparent text-white hover:text-amber-400 transition-colors duration-300 cursor-pointer"
        aria-label="Previous slide"
      >
        <span className="text-3xl font-bold">&lt;</span>
      </button>
      <button
        onClick={handleNext}
        className="absolute right-0 top-0 bottom-0 w-16 z-30 flex items-center justify-center bg-transparent text-white hover:text-amber-400 transition-colors duration-300 cursor-pointer"
        aria-label="Next slide"
      >
        <span className="text-3xl font-bold">&gt;</span>
      </button>

      {/* Pagination indicators - thin horizontal dashes with staggered entrance animation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
        <div className="relative flex gap-3">
          {/* Static Background Dashes */}
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="h-[3px] w-8 bg-white/40 hover:bg-white/70 transition-colors cursor-pointer rounded-none dot"
              style={{ '--delay': `${index * 0.2}s` } as React.CSSProperties}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}

          {/* Sliding Active Dash Highlight */}
          <div
            className="absolute top-0 h-[3px] w-8 bg-amber-500 rounded-none pointer-events-none transition-transform duration-[800ms] ease-in-out"
            style={{
              transform: `translateX(${activeSlide * 44}px)` // w-8 (32px) + gap-3 (12px) = 44px spacing
            }}
          />
        </div>
      </div>
      {/* CSS for dot animation */}
      <style jsx>{`
        @keyframes slideInFromRight {
          from { opacity: 0; transform: translateX(100%); }
          to { opacity: 1; transform: translateX(0); }
        }
        .dot {
          opacity: 0;
          animation: slideInFromRight 0.5s forwards;
          animation-delay: var(--delay);
        }
      `}</style>
    </section>
  );
}
