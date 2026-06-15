"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiLockClosed, HiVideoCamera, HiHome, HiBell } from "react-icons/hi";

interface Product {
  id: string;
  title: string;
  desc: string;
  image: string;
  productImage: string;
  link: string;
}

interface Category {
  id: string;
  name: string;
  icon: React.ComponentType<{ size: number }>;
  products: Product[];
}

const scenarios: Category[] = [
  {
    id: "entrance",
    name: "Entrance Security",
    icon: HiLockClosed,
    products: [
      {
        id: "motion",
        title: "Motion Sensor (ZP1)",
        desc: "Magnetic Suction Design | 360° Rotation Adjustment | Smart Scene Linkage | Temp Compensation Tech",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/wifi-indoor-camera.png",
        link: "/products?category=Sensors"
      },
      {
        id: "doorbell",
        title: "Video Doorbell 2K",
        desc: "2K Resolution | Ultra-Wide Field of View | Active Response | Night Vision",
        image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/smart-doorbell.png",
        link: "/products?category=Doorbell"
      },
      {
        id: "lock",
        title: "Smart Lock K3 Pro",
        desc: "3D Face Unlock | Fingerprint Scanner | Built-in Viewer | Keyless Entry",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/smart-lock.png",
        link: "/products?category=Locks"
      }
    ]
  },
  {
    id: "outdoor",
    name: "Outdoor Security",
    icon: HiVideoCamera,
    products: [
      {
        id: "solar",
        title: "Cell Go Solar Camera",
        desc: "100% Wire-Free | Direct Solar Backup | AI Human Warning | Two-Way Communication",
        image: "https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/wire-free-camera.png",
        link: "/products?category=Wire-Free"
      },
      {
        id: "outdoor-cam",
        title: "Cruiser Dual Outdoor",
        desc: "Dual Lenses | 360° Smart Auto Tracking | Dual-Band Wi-Fi 6 | IP66 Weatherproof",
        image: "https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/wifi-outdoor-camera.png",
        link: "/products?category=Outdoor"
      }
    ]
  },
  {
    id: "indoor",
    name: "Indoor Security",
    icon: HiHome,
    products: [
      {
        id: "ranger",
        title: "Ranger 2 Series",
        desc: "AI Human Tracking | 360° Visual Coverage | Privacy Shutter | Abnormal Sound Alarm",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/wifi-indoor-camera.png",
        link: "/products?category=Indoor"
      },
      {
        id: "door-sensor",
        title: "Smart Contact Sensor",
        desc: "Magnetic Door Sensor | Real-time Open/Close Alerts | Compact Placement | Tamper Protection",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/imou-iot.png",
        link: "/products?category=Sensors"
      }
    ]
  },
  {
    id: "smartliving",
    name: "Smart Living",
    icon: HiBell,
    products: [
      {
        id: "router",
        title: "Mesh Wi-Fi AX3000",
        desc: "Seamless Home Roaming | Gigabit Speeds | Connects Up to 128 Smart IoT Devices",
        image: "https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/imou-link.png",
        link: "/products?category=Link"
      },
      {
        id: "robot",
        title: "Robot Vacuum RV1",
        desc: "Auto Empty Base Station | 3000Pa Suction | LiDAR Route Mapping | Mop & Vacuum Dual Setup",
        image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1200&h=600&q=80",
        productImage: "/products/imou-robots.png",
        link: "/products?category=Robots"
      }
    ]
  }
];

interface FlatSlide extends Product {
  catIdx: number;
  prodIdx: number;
}

export default function ScenarioShowcase() {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Build flat slide array: all products across all categories in order
  const allSlides: FlatSlide[] = useMemo(() => {
    return scenarios.flatMap((cat, catIdx) =>
      cat.products.map((prod, prodIdx) => ({
        ...prod,
        catIdx,
        prodIdx,
      }))
    );
  }, []);

  // Compute the start index of each category in the flat array
  const categoryStartIndex = useMemo(() => {
    const starts: number[] = [];
    let offset = 0;
    for (const cat of scenarios) {
      starts.push(offset);
      offset += cat.products.length;
    }
    return starts;
  }, []);

  // Current global slide index
  const currentGlobalIdx = categoryStartIndex[activeCategoryIdx] + activeProductIdx;

  const activeCategory = scenarios[activeCategoryIdx];
  const activeProduct = activeCategory.products[activeProductIdx] || activeCategory.products[0];

  // Clear any running auto-slide timer
  const clearAutoSlide = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start auto-sliding within the current category
  const startAutoSlide = useCallback((catIdx: number) => {
    clearAutoSlide();
    const catProducts = scenarios[catIdx].products;
    if (catProducts.length <= 1) return;

    intervalRef.current = setInterval(() => {
      setActiveProductIdx((prev) => {
        const next = (prev + 1) % catProducts.length;
        return next;
      });
    }, 3500);
  }, [clearAutoSlide]);

  // Handle category change (hover or click)
  const handleCategoryChange = useCallback((idx: number) => {
    if (idx === activeCategoryIdx) return;
    setActiveCategoryIdx(idx);
    setActiveProductIdx(0);
    startAutoSlide(idx);
  }, [activeCategoryIdx, startAutoSlide]);

  // Start auto-slide on mount for the initial category
  useEffect(() => {
    startAutoSlide(0);
    return () => clearAutoSlide();
  }, [startAutoSlide, clearAutoSlide]);

  return (
    <section className="bg-white pt-8 sm:pt-10 pb-0">
      {/* Centered Heading & Subheading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 sm:mb-14">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Powering Smart Security with Intelligence
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
          Experience intelligent security designed to protect what matters — seamlessly, effortlessly, and always connected.
        </p>
      </div>

      {/* Main Interactive Scene Frame (Full Bleed) */}
      <div className="relative w-full h-[95vh] overflow-hidden bg-gray-950">

        {/* ── Sliding Image Strip ── */}
        <div
          className="absolute inset-0 flex transition-transform duration-700 ease-in-out will-change-transform"
          style={{
            width: `${allSlides.length * 100}%`,
            transform: `translateX(-${(currentGlobalIdx / allSlides.length) * 100}%)`,
          }}
        >
          {allSlides.map((slide, idx) => (
            <div
              key={`slide-${slide.catIdx}-${slide.id}`}
              className="relative h-full shrink-0"
              style={{ width: `${100 / allSlides.length}%` }}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                className="object-cover"
                priority={idx < 3}
              />
            </div>
          ))}
        </div>

        {/* Dark gradient overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-black/35 z-10" />

        {/* ── Top: Category Tabs — icon-only collapsed, expand on active/hover ── */}
        <div className="absolute top-10 left-6 z-20 flex items-center gap-2">
          {scenarios.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = idx === activeCategoryIdx;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(idx)}
                onMouseEnter={() => handleCategoryChange(idx)}
                className={`group flex items-center h-11 rounded-xl cursor-pointer overflow-hidden backdrop-blur-xl transition-all duration-400 ease-in-out ${isActive
                  ? "bg-black/50 border-2 border-amber-500 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] w-auto px-4 gap-2.5"
                  : "bg-black/40 border border-white/20 text-gray-200 hover:text-amber-400 hover:bg-black/55 hover:border-amber-500/40 w-11 hover:w-[200px] px-0 hover:px-4 gap-0 hover:gap-2.5"
                  }`}
                style={{ transitionProperty: 'width, padding, gap, background-color, border-color, box-shadow, color' }}
              >
                <span className={`flex items-center justify-center shrink-0 ${isActive ? '' : 'w-11 h-11 group-hover:w-auto group-hover:h-auto'}`}>
                  <Icon size={18} />
                </span>
                <span
                  className={`whitespace-nowrap text-xs sm:text-sm font-semibold tracking-tight transition-opacity duration-300 ${isActive
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100 delay-100"
                    }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Slide Indicator Dashes ── */}
        <div className="absolute bottom-[280px] sm:bottom-[310px] md:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {activeCategory.products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveProductIdx(idx)}
              className={`h-[4px] w-8 transition-all duration-300 cursor-pointer rounded-full ${idx === activeProductIdx
                ? "bg-amber-500"
                : "bg-white/40 hover:bg-white/60"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* ── Bottom Overlay Container ── */}
        <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row items-stretch md:items-end justify-between gap-4">

          {/* Active Product Detailed Card with amber border */}
          <div className="animated-border-wrapper w-full md:w-[440px] shadow-2xl transition-all duration-500">
            <div className="flex items-center gap-4 p-4">
              {/* Left: Scene image with padding and rounded corners */}
              <div className="relative w-32 sm:w-36 h-28 sm:h-32 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right: Content details */}
              <div className="flex-1 min-w-0 flex flex-col justify-center text-white overflow-hidden">
                <div>
                  <h3 className="font-extrabold text-base sm:text-lg tracking-tight mb-1 truncate">
                    {activeProduct.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-white/90 leading-relaxed tracking-tight font-medium overflow-hidden text-ellipsis line-clamp-2">
                    {activeProduct.desc}
                  </p>
                </div>

                {/* Learn More Button */}
                <Link
                  href={activeProduct.link}
                  className="inline-block self-start mt-3 px-5 py-1.5 bg-white text-amber-600 hover:bg-amber-50 hover:text-amber-700 text-xs font-bold rounded-full transition-all duration-200 shadow-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
