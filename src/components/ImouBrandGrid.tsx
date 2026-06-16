"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

interface GridItem {
  type: "image" | "letter";
  title?: string;
  subtitle?: string;
  image?: string;
  letter?: string;
  rowIdx: number;
}

const gridData: GridItem[] = [
  // ROW 1: Left (Image), Middle (I), Right (Image)
  {
    type: "image",
    subtitle: "INTELLIGENT VISION",
    title: "4K Clarity & Smart Detection",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 1,
  },
  {
    type: "letter",
    letter: "I",
    rowIdx: 1,
  },
  {
    type: "image",
    subtitle: "CHAMPAGNE SATIN",
    title: "Sleek Aesthetics, Guarding Space",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 1,
  },

  // ROW 2: Left (Image), Middle (M), Right (Image)
  {
    type: "image",
    subtitle: "ENTRANCE DOME",
    title: "Secure Portal Verification",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 2,
  },
  {
    type: "letter",
    letter: "M",
    rowIdx: 2,
  },
  {
    type: "image",
    subtitle: "RANGER SERIES",
    title: "360° Smart Auto Tracking",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 2,
  },

  // ROW 3: Left (Image), Middle (O), Right (Image)
  {
    type: "image",
    subtitle: "CONNECTIVITY HUB",
    title: "Mesh AX3000 Router Control",
    image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 3,
  },
  {
    type: "letter",
    letter: "O",
    rowIdx: 3,
  },
  {
    type: "image",
    subtitle: "INTEGRATED SYSTEM",
    title: "Connected Voice & Scene Sync",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 3,
  },

  // ROW 4: Left (Image), Middle (U), Right (Image)
  {
    type: "image",
    subtitle: "AUTOMATED LIVING",
    title: "Robot Vacuum RV1 Cleaning",
    image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 4,
  },
  {
    type: "letter",
    letter: "U",
    rowIdx: 4,
  },
  {
    type: "image",
    subtitle: "CORE ENCRYPTION",
    title: "Military AES-256 Vault Backup",
    image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&w=600&h=800&q=80",
    rowIdx: 4,
  },
];

// Staggered Entrance Animation Variants
const itemVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    }
  }
};

function GridTile({
  item,
  idx,
  hoveredRow,
  setHoveredRow,
  isInView,
}: {
  item: GridItem;
  idx: number;
  hoveredRow: number | null;
  setHoveredRow: (row: number | null) => void;
  isInView: boolean;
}) {
  const tileRef = useRef<HTMLDivElement>(null);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  // Determine if this tile's row is active
  const isRowActive = hoveredRow === item.rowIdx;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tileRef.current) return;
    setIsHovered(true);
    const box = tileRef.current.getBoundingClientRect();
    const xVal = e.clientX - box.left;
    const yVal = e.clientY - box.top;

    // Tilt (max 10 degrees)
    const rX = -((yVal - box.height / 2) / (box.height / 2)) * 10;
    const rY = ((xVal - box.width / 2) / (box.width / 2)) * 10;
    setTiltX(rX);
    setTiltY(rY);

    setGlareX((xVal / box.width) * 100);
    setGlareY((yVal / box.height) * 100);

    if (item.type === "letter" && hoveredRow !== item.rowIdx) {
      setHoveredRow(item.rowIdx);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltX(0);
    setTiltY(0);
    setGlareX(50);
    setGlareY(50);
    if (item.type === "letter") {
      setHoveredRow(null);
    }
  };

  if (item.type === "letter") {
    return (
      <motion.div variants={itemVariants} className="w-full" style={{ perspective: 1000 }}>
        <motion.div
          ref={tileRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          animate={{ rotateX: tiltX, rotateY: tiltY, scale: isHovered ? 1.04 : 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-[110px] sm:h-[180px] md:h-[360px] rounded-xl sm:rounded-2xl md:rounded-[24px] bg-gradient-to-b from-[#18181a] via-[#101012] to-[#08080a] border border-white/10 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl transform-gpu cursor-default"
        >
          {/* Amber-Gold glowing spotlight */}
          <div className={`absolute w-36 h-36 rounded-full bg-amber-500/10 blur-[50px] transition-opacity duration-500 ${isHovered ? "opacity-100 animate-pulse" : "opacity-30"}`} />

          {/* Subtle grid background pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

          {/* Brand Header */}
          <span
            className="absolute top-2 sm:top-4 md:top-6 text-[5px] sm:text-[7px] md:text-[8px] font-bold tracking-[0.3em] text-white/35 uppercase select-none"
            style={{ transform: "translateZ(15px)" }}
          >
            IMOU CORE
          </span>

          {/* Large Golden Serif Letter */}
          <motion.h3
            className="text-3xl sm:text-5xl md:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-300 via-yellow-100 to-amber-600 tracking-tight drop-shadow-[0_8px_24px_rgba(245,158,11,0.3)] select-none"
            style={{ transform: "translateZ(45px)" }}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: idx * 0.08 + 0.15 }}
          >
            {item.letter}
          </motion.h3>

          {/* Brand Footer */}
          <span
            className="absolute bottom-2 sm:bottom-4 md:bottom-6 text-[5px] sm:text-[6px] md:text-[7px] font-black tracking-[0.2em] text-amber-500/60 uppercase select-none"
            style={{ transform: "translateZ(15px)" }}
          >
            EST. 2015
          </span>
        </motion.div>
      </motion.div>
    );
  }

  // Showcase image tiles
  return (
    <motion.div variants={itemVariants} className="w-full" style={{ perspective: 1000 }}>
      <motion.div
        ref={tileRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tiltX,
          rotateY: tiltY,
          scale: isHovered ? 1.04 : isRowActive ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`w-full h-[110px] sm:h-[180px] md:h-[360px] rounded-xl sm:rounded-2xl md:rounded-[24px] overflow-hidden border relative shadow-xl transform-gpu cursor-default transition-all duration-500 ${isHovered
            ? "border-amber-500/40 shadow-amber-500/10 z-20"
            : isRowActive
              ? "border-amber-500/30 shadow-amber-500/5 z-10 brightness-[1.03]"
              : "border-white/5 shadow-black/20 z-10"
          }`}
      >
        {/* Background Image with translateZ parallax */}
        <motion.div
          className="absolute inset-0 w-full h-full transform-gpu"
          style={{ transform: "translateZ(0px)" }}
          initial={{ scale: 1.22, opacity: 0 }}
          animate={isInView ? { scale: isHovered ? 1.14 : isRowActive ? 1.10 : 1.08, opacity: 1 } : { scale: 1.22, opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: idx * 0.08 }}
        >
          <Image
            src={item.image!}
            alt={item.title!}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Dark shading overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15 z-10" />
          <div className={`absolute inset-0 bg-amber-500/10 mix-blend-overlay transition-opacity duration-500 ${isHovered || isRowActive ? 'opacity-100' : 'opacity-0'}`} />
        </motion.div>

        {/* Floating Glare Effect */}
        {(isHovered || isRowActive) && (
          <div
            className="absolute inset-0 z-25 pointer-events-none transition-opacity duration-300 opacity-60 mix-blend-overlay"
            style={{
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
            }}
          />
        )}

        {/* Luxury Catalog Bracket Logo (Top Right corner) */}
        <div
          className="absolute top-2 sm:top-3 md:top-5 right-2 sm:right-3 md:right-5 z-20 w-2 h-2 md:w-4 md:h-4 border-t-2 border-r-2 transition-all duration-300 transform-gpu"
          style={{
            borderColor: isHovered || isRowActive ? "rgba(245, 158, 11, 0.8)" : "rgba(255, 255, 255, 0.2)",
            transform: "translateZ(20px)"
          }}
        />

        {/* Product Metadata Details */}
        <div
          className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-2 sm:left-4 md:left-6 right-2 sm:right-4 md:right-6 z-20 space-y-0.5 md:space-y-1.5 pointer-events-none transform-gpu"
          style={{ transform: "translateZ(35px)" }}
        >
          <span className="text-[6px] sm:text-[8px] md:text-[9px] font-extrabold tracking-[0.2em] text-amber-500 uppercase block">
            {item.subtitle}
          </span>
          <h4 className="text-[8px] sm:text-xs md:text-base font-bold text-white tracking-tight leading-tight line-clamp-2">
            {item.title}
          </h4>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ImouBrandGrid() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isSectionInView = useInView(sectionRef, { once: true, amount: 0.1 });

  // Grid Stagger Container Variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1, // Stagger cascade delay
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-24 bg-white overflow-hidden relative border-t border-gray-100"
    >
      {/* Decorative background lights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-amber-500/[0.02] to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#f3f4f6_1px,transparent_1px)] bg-[size:32px_32px] opacity-[0.6] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 text-[10px] sm:text-[11px] font-bold rounded-full uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          Brand Collection
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 leading-tight">
          Redefining Smart Living, <br className="sm:hidden" />
          <span className="text-amber-500">
            One Detail at a Time.
          </span>
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
          Imou Premium ecosystems fuse cutting-edge home protection technology with luxury design coordinates.
        </p>
      </div>

      {/* Grid Container with Stagger Variants */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isSectionInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6 relative z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        {gridData.map((item, idx) => (
          <GridTile
            key={`${item.type}-${idx}`}
            item={item}
            idx={idx}
            hoveredRow={hoveredRow}
            setHoveredRow={setHoveredRow}
            isInView={isSectionInView}
          />
        ))}
      </motion.div>
    </section>
  );
}
