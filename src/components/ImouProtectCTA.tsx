"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useInView, animate } from "framer-motion";

// Custom SVG Icons matching the reference image precisely
const CloudIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
  </svg>
);

const AiIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
    <text x="6.5" y="15" fontSize="7" fontWeight="950" fill="currentColor">AI</text>
  </svg>
);

const ShareIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" fill="currentColor" />
    <circle cx="6" cy="12" r="3" fill="currentColor" />
    <circle cx="18" cy="19" r="3" fill="currentColor" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const ReportIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H10v-2h4v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
  </svg>
);

const DownloadIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-8L4.02 8 4 20c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
    <text x="6" y="13" fontSize="5.5" fontWeight="955" fill="currentColor">SD</text>
    <path d="M12 13v4h-3l3.5 3.5 3.5-3.5h-3v-4h-1z" fill="currentColor" />
  </svg>
);

const HealthIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 15.3l-2.76 1.62.73-3.13-2.42-2.1 3.19-.27L12 9.2l1.26 2.92 3.19.27-2.42 2.1.73 3.13L12 16.3z" />
  </svg>
);

// Lock icon for the default state representation
const LockIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" fill="currentColor" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export default function ImouProtectCTA() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isUserInteracted, setIsUserInteracted] = useState(false);

  // States for 3D Perspective Card Tilt on Mouse Move
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragConstraintsRef = useRef<HTMLDivElement>(null);

  // Detect scroll entry using framer-motion useInView
  const isInView = useInView(scrollRef, { once: false, amount: 0.35 });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Motion values for drag slider
  const x = useMotionValue(0);

  useEffect(() => {
    if (isMobile) {
      setIsUnlocked(true);
      x.set(126);
    }
  }, [isMobile, x]);
  const progressWidth = useTransform(x, (latest) => `${latest + 16}px`);

  // Map horizontal glide to 3D Y-axis rotation so the crystalline diamond spins!
  const handleRotateY = useTransform(x, [0, 126], [0, 360]);

  // Handle scroll trigger effect to snap state with a 2-second delay
  useEffect(() => {
    if (isMobile) return;
    let timeoutId: NodeJS.Timeout;

    if (isInView && !isUserInteracted) {
      // When scrolled into view, wait 2 seconds before executing the glide and slide-in transition
      timeoutId = setTimeout(() => {
        animate(x, 126, { duration: 2.5, ease: [0.16, 1, 0.3, 1] });
        setIsUnlocked(true);
      }, 2000);
    } else if (!isInView) {
      // Reset immediately when scrolled out, and clear any pending timeouts
      if (timeoutId!) clearTimeout(timeoutId);
      animate(x, 0, { duration: 2.5, ease: [0.16, 1, 0.3, 1] });
      setIsUnlocked(false);
      setIsUserInteracted(false);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isInView, isUserInteracted, isMobile, x]);

  // Handle the automatic reset back to locked state after staying at the end for 2 seconds
  useEffect(() => {
    if (isMobile) return;
    let timeoutId: NodeJS.Timeout;

    if (isUnlocked && !isUserInteracted && isInView) {
      // Wait for 2.5s glide animation to complete + 2s stay duration = 4.5 seconds total
      timeoutId = setTimeout(() => {
        animate(x, 0, { duration: 2.5, ease: [0.16, 1, 0.3, 1] });
        setIsUnlocked(false);
      }, 4500);
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isUnlocked, isUserInteracted, isInView]);

  const handleDragStart = () => {
    setIsUserInteracted(true);
  };

  const handleDragEnd = () => {
    setIsUserInteracted(true);
    const currentX = x.get();
    if (currentX > 90) {
      animate(x, 126, { duration: 0.5, ease: [0.16, 1, 0.3, 1] });
      setIsUnlocked(true);
    } else {
      animate(x, 0, { duration: 0.5, ease: [0.16, 1, 0.3, 1] });
      setIsUnlocked(false);
    }
  };

  const handleReset = () => {
    setIsUserInteracted(false);
    animate(x, 0, { duration: 0.5, ease: [0.16, 1, 0.3, 1] });
    setIsUnlocked(false);
  };

  // Compute 3D tilt coordinates based on cursor placement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const card = containerRef.current;
    const box = card.getBoundingClientRect();
    const xVal = e.clientX - box.left;
    const yVal = e.clientY - box.top;

    // Smooth 3D tilt: max 5 degrees tilt rotation
    const rX = -((yVal - box.height / 2) / (box.height / 2)) * 4;
    const rY = ((xVal - box.width / 2) / (box.width / 2)) * 4;

    setTiltX(rX);
    setTiltY(rY);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
  };

  return (
    <section ref={scrollRef} className="pt-6 sm:pt-8 pb-14 sm:pb-20 bg-white overflow-hidden relative">

      {/* Dynamic ambient backglow dropshadow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-gradient-to-r from-amber-500/[0.02] to-yellow-500/[0.02] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Centered Header Section (Keep as requested) */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 text-[10px] sm:text-[11px] font-bold rounded-full uppercase tracking-wider mb-3.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Imou Ecosystem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight mb-3"
          >
            Security That <span className="text-amber-500">Evolves With You</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 25 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium"
          >
            Intelligent protection plans built to adapt as your world changes.
          </motion.p>
        </div>

        {/* 3D Perspective Wrapper */}
        <div className="perspective-[1200px] w-full">
          {/* Main wide card: Tilt animation on mouse move */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ rotateX: tiltX, rotateY: tiltY }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            style={{ transformStyle: "preserve-3d" }}
            className="bg-white rounded-[24px] shadow-[0_35px_80px_rgba(0,0,0,0.065),_0_0_1px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden grid md:grid-cols-10 items-stretch min-h-[400px] relative transform-gpu"
          >

            {/* LEFT COLUMN: ~30% Width (Luxurious Obsidian/Carbon theme) */}
            <div className="hidden md:flex md:col-span-3 bg-gradient-to-b from-[#1C1C1E] via-[#121214] to-[#0A0A0C] p-8 sm:p-10 flex-col justify-between relative overflow-hidden border-r border-[#2D2D30]/30 transform-gpu" style={{ transform: "translateZ(30px)" }}>

              {/* Holographic Radar curved lines in bottom-left corner */}
              <svg className="absolute bottom-0 left-0 w-56 h-56 opacity-10 pointer-events-none" viewBox="0 0 100 100">
                <circle cx="0" cy="100" r="20" fill="none" stroke="url(#goldGrad)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="0" cy="100" r="40" fill="none" stroke="white" strokeWidth="1.0" />
                <circle cx="0" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.8" strokeDasharray="4 2" />
                <circle cx="0" cy="100" r="80" fill="none" stroke="url(#goldGrad)" strokeWidth="1.0" />
                <circle cx="0" cy="100" r="100" fill="none" stroke="white" strokeWidth="0.6" />
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FBBF24" />
                    <stop offset="100%" stopColor="#D97706" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Glowing radial spot */}
              <div className="absolute top-10 left-10 w-32 h-32 bg-amber-500/[0.04] rounded-full blur-2xl pointer-events-none" />

              {/* Title Proposition (Sleek layout with Gold Highlight) */}
              <div className="space-y-3 relative z-10 pt-4" style={{ transform: "translateZ(10px)" }}>
                <span className="text-[9px] font-bold tracking-[0.25em] text-amber-500/90 uppercase block">
                  Subscription Control
                </span>
                <h3 className="text-2xl sm:text-[26px] font-black text-white leading-[1.25] tracking-tight">
                  Slide to Level up <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500">
                    Your Security
                  </span>
                </h3>
              </div>

              {/* Interactive Slider Track (horizontal orange track line & solid dot handle) */}
              <div className="pt-10 pb-4 relative z-10 w-full" style={{ transform: "translateZ(20px)" }}>
                <div
                  ref={dragConstraintsRef}
                  className="relative h-12 bg-black/45 border border-white/[0.06] rounded-full flex items-center px-4 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)] w-full max-w-[170px]"
                >
                  {/* Horizontal slider glowing track */}
                  <div className="absolute left-4 right-4 h-[2px] bg-white/[0.08]" />
                  <motion.div
                    className="absolute left-4 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.6)]"
                    style={{ width: progressWidth }}
                  />

                  {/* Slider Handle (3D crystalline diamond gold texture, rotating on Y-axis as dragged) */}
                  <motion.div
                    drag="x"
                    dragElastic={0}
                    dragMomentum={false}
                    dragConstraints={{ left: 0, right: 126 }}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    style={{ x, rotateY: handleRotateY, transformStyle: "preserve-3d" }}
                    className="relative z-10 w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-600 border border-white/40 flex items-center justify-center cursor-grab active:cursor-grabbing shadow-[0_4px_14px_rgba(245,158,11,0.5)] transform-gpu"
                  >
                    {/* Inner gold glow and shine core */}
                    <div className="w-5 h-5 bg-gradient-to-tl from-amber-500 to-yellow-100 rounded-md border border-white/20 shadow-inner flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-950 animate-pulse" />
                    </div>
                  </motion.div>
                </div>

                {isUnlocked && (
                  <button
                    onClick={handleReset}
                    className="mt-5 text-[9px] font-black text-amber-500/80 hover:text-amber-400 hover:underline transition-colors uppercase tracking-[0.2em] block text-left"
                  >
                    Reset Demo
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: ~70% Width (Luxury Champagne/Satin gradient with 3D watermark and 3D sliding template) */}
            <div className="md:col-span-7 relative overflow-hidden bg-white transform-gpu" style={{ transform: "translateZ(10px)", transformStyle: "preserve-3d" }}>

              {/* Faint high-end dots grid overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[size:16px_16px] opacity-[0.35] pointer-events-none" />

              {/* ── LAYER 1: BASE/LOCKED STATE (Sleek locked UI in clean white) ── */}
              <div className="absolute inset-0 p-5 sm:p-12 flex flex-col justify-between z-10 bg-[#FAF9F5] transform-gpu" style={{ transformStyle: "preserve-3d" }}>

                {/* Base Radar Hologram Watermark (Grey) - slanted in 3D perspective */}
                <div className="absolute right-0 bottom-0 top-0 w-[420px] flex items-center justify-center pointer-events-none opacity-[0.02] text-gray-900 translate-x-20 translate-y-6">
                  <div className="relative w-[380px] h-[380px] flex items-center justify-center animate-spin-3d">
                    <div className="absolute w-full h-full rounded-full border-[2.5px] border-current" />
                    <div className="absolute w-[320px] h-[320px] rounded-full border-[2.5px] border-current border-dashed" />
                    <div className="absolute w-[260px] h-[260px] rounded-full border-[2.5px] border-current" />
                    <svg className="w-44 h-44" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M50,15 L80,25 L80,55 C80,72 67,85 50,90 C33,85 20,72 20,55 L20,25 L50,15 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
                      <path d="M50,20 L75,28.5 L75,55 C75,69.5 64,81 50,85 C36,81 25,69.5 25,55 L25,28.5 L50,20 Z" />
                    </svg>
                  </div>
                </div>

                <div className="relative z-10 space-y-8" style={{ transform: "translateZ(15px)" }}>
                  {/* Header Title */}
                  <div className="flex justify-between items-baseline border-b border-gray-200/50 pb-4">
                    <h4 className="text-[15px] font-black text-gray-800 uppercase tracking-widest">
                      No Plan
                    </h4>
                    <span className="text-[9px] font-bold text-gray-400 tracking-widest uppercase bg-gray-200/50 px-2 py-0.5 rounded-md">
                      Basic Tier
                    </span>
                  </div>

                  {/* 5-Column Grid exactly matching the reference image layout */}
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-y-6 sm:gap-y-10 gap-x-2 sm:gap-x-4">
                    {/* Item 1: Locked Cloud Storage */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5">
                        <div className="w-14 h-14 rounded-full border border-gray-200/60 bg-gray-200/40 text-gray-400 flex items-center justify-center shadow-sm">
                          <LockIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tight leading-tight max-w-[80px]">
                          Cloud Storage
                        </span>
                      </div>
                    </div>

                    {/* Item 2: Locked Enhanced AI */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5">
                        <div className="w-14 h-14 rounded-full border border-gray-200/60 bg-gray-200/40 text-gray-400 flex items-center justify-center shadow-sm">
                          <LockIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tight leading-tight max-w-[100px]">
                          Enhanced AI Detection
                        </span>
                      </div>
                    </div>

                    {/* Item 3: Active blue Share Device (Unlocking cap) */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-blue-200 bg-blue-500/10 text-blue-500 flex items-center justify-center shadow-[0_4px_12px_rgba(59,130,246,0.12)] transition-transform duration-300 group-hover:scale-105">
                          <ShareIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-700 tracking-tight leading-tight max-w-[100px]">
                          Share Device to More Users
                        </span>
                      </div>
                    </div>

                    {/* Item 4: Locked Security Report */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5">
                        <div className="w-14 h-14 rounded-full border border-gray-200/60 bg-gray-200/40 text-gray-400 flex items-center justify-center shadow-sm">
                          <LockIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tight leading-tight max-w-[90px]">
                          Security Report
                        </span>
                      </div>
                    </div>

                    {/* Item 5: Locked SD Download */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5">
                        <div className="w-14 h-14 rounded-full border border-gray-200/60 bg-gray-200/40 text-gray-400 flex items-center justify-center shadow-sm">
                          <LockIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tight leading-tight max-w-[90px]">
                          Remote SD Download
                        </span>
                      </div>
                    </div>

                    {/* Item 6: Locked Device Health */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5">
                        <div className="w-14 h-14 rounded-full border border-gray-200/60 bg-gray-200/40 text-gray-400 flex items-center justify-center shadow-sm">
                          <LockIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tight leading-tight max-w-[80px]">
                          Device Health Guard
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── LAYER 2: SLIDING PANEL/GOLD TEMPLATE (3D Swing-in Page reveal) ── */}
              <div
                className="absolute inset-0 p-5 sm:p-12 flex flex-col justify-between z-20 bg-gradient-to-tr from-[#FDFBF7] via-[#FCF9F3] to-[#F7F3E9] transition-all duration-[2500ms] transform-gpu"
                style={{
                  transform: isUnlocked
                    ? "perspective(1200px) translateX(0) rotateY(0deg)"
                    : "perspective(1200px) translateX(100%) rotateY(20deg)",
                  opacity: isUnlocked ? 1 : 0,
                  transformOrigin: "right center",
                  transformStyle: "preserve-3d",
                  transitionProperty: "transform, opacity",
                  transitionDuration: "2500ms",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              >
                {/* Active Glowing Golden Radar 3D Watermark - tilted in perspective & rotating */}
                <div className="absolute right-0 bottom-0 top-0 w-[420px] flex items-center justify-center pointer-events-none opacity-[0.035] text-amber-900 translate-x-20 translate-y-6">
                  <div className="relative w-[380px] h-[380px] flex items-center justify-center animate-spin-3d">
                    <div className="absolute w-full h-full rounded-full border-[2.5px] border-current" />
                    <div className="absolute w-[320px] h-[320px] rounded-full border-[2.5px] border-current border-dashed" />
                    <div className="absolute w-[260px] h-[260px] rounded-full border-[2.5px] border-current" />
                    <svg className="w-44 h-44 animate-[pulse_4s_ease-in-out_infinite]" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M50,15 L80,25 L80,55 C80,72 67,85 50,90 C33,85 20,72 20,55 L20,25 L50,15 Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
                      <path d="M50,20 L75,28.5 L75,55 C75,69.5 64,81 50,85 C36,81 25,69.5 25,55 L25,28.5 L50,20 Z" />
                    </svg>
                  </div>
                </div>

                <div className="relative z-10 space-y-8" style={{ transform: "translateZ(20px)" }}>
                  {/* Unlocked Header Title */}
                  <div className="flex justify-between items-baseline border-b border-amber-500/10 pb-4">
                    <h4 className="text-[15px] font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                      Imou Protect Plus
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                    </h4>
                    <span className="text-[9px] font-black text-amber-600 tracking-widest uppercase bg-amber-500/15 border border-amber-500/20 px-2.5 py-0.5 rounded-md">
                      Premium Active
                    </span>
                  </div>

                  {/* 6-Column Grid */}
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-y-6 sm:gap-y-10 gap-x-2 sm:gap-x-4">
                    {/* Item 1: Unlocked Cloud Storage */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <CloudIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[80px]">
                          Cloud Storage
                        </span>
                      </div>
                    </div>

                    {/* Item 2: Unlocked Enhanced AI */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <AiIcon className="w-6 h-6 text-amber-500" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[100px]">
                          Enhanced AI Detection
                        </span>
                      </div>
                    </div>

                    {/* Item 3: Unlocked Share Device */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <ShareIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[100px]">
                          Share Device to More Users
                        </span>
                      </div>
                    </div>

                    {/* Item 4: Unlocked Security Report */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <ReportIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[90px]">
                          Security Report
                        </span>
                      </div>
                    </div>

                    {/* Item 5: Unlocked SD Download */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <DownloadIcon className="w-6 h-6 text-amber-500" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[90px]">
                          Remote SD Download
                        </span>
                      </div>
                    </div>

                    {/* Item 6: Unlocked Device Health Guard */}
                    <div className="flex flex-col">
                      <div className="flex flex-col items-center text-center space-y-2.5 group">
                        <div className="w-14 h-14 rounded-full border border-amber-500/30 bg-amber-500/[0.06] text-amber-500 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-amber-500/15 group-hover:shadow-[0_4px_16px_rgba(245,158,11,0.2)] shadow-sm">
                          <HealthIcon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-extrabold text-gray-800 tracking-tight leading-tight max-w-[80px]">
                          Device Health Guard
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </motion.div>
        </div>

      </div>

      {/* Self-contained 3D perspective spin animation for Hologram disc */}
      <style>{`
        @keyframes spin3d {
          from { transform: perspective(800px) rotateX(55deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(55deg) rotateZ(360deg); }
        }
        .animate-spin-3d {
          animation: spin3d 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
