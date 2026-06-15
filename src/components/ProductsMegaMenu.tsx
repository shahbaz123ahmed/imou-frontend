"use client";

import { useEffect, useRef, useState } from "react";
import { megaMenuData, Category } from "@/data/megaMenuData";
import Image from "next/image";
import Link from "next/link";
import { HiChevronLeft, HiChevronRight, HiArrowRight } from "react-icons/hi";

import { products } from "@/data/productsData";

interface ProductsMegaMenuProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function ProductsMegaMenu({
  isOpen,
  onMouseEnter,
  onMouseLeave,
}: ProductsMegaMenuProps) {
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showPrevBtn, setShowPrevBtn] = useState(false);
  const [showNextBtn, setShowNextBtn] = useState(false);

  const activeCategory = megaMenuData[activeCategoryIdx];

  // Recalculate scroll progress and navigation button visibility
  const updateScrollState = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollLeft = container.scrollLeft;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;

    setShowPrevBtn(scrollLeft > 5);
    setShowNextBtn(scrollLeft < maxScrollLeft - 5);

    const progress = maxScrollLeft > 0 ? (scrollLeft / maxScrollLeft) * 100 : 0;
    setScrollProgress(progress);
  };

  // Trigger state update when category changes or component mounts
  useEffect(() => {
    updateScrollState();
    // Reset scroll position when category changes
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollLeft = 0;
    }
  }, [activeCategoryIdx, isOpen]);

  // Scroll next/prev handler
  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 300; // Average card width + gap
    const targetScroll = container.scrollLeft + (direction === "right" ? scrollAmount : -scrollAmount);
    
    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute left-0 right-0 top-16 bg-white border-b border-gray-100 shadow-2xl z-40 transition-all duration-300 origin-top ${
        isOpen
          ? "opacity-100 translate-y-0 scale-y-100"
          : "opacity-0 -translate-y-4 scale-y-95 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex gap-8 h-[460px] relative">
        
        {/* LEFT PANEL: Category Sidebar */}
        <div className="w-[260px] shrink-0 border-r border-gray-100 pr-6 flex flex-col h-full overflow-y-auto scrollbar-hide">
          <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-4 select-none">
            Product categories
          </span>
          <div className="flex flex-col gap-1">
            {megaMenuData.map((category, idx) => {
              const isActive = idx === activeCategoryIdx;
              return (
                <button
                  key={category.id}
                  onMouseEnter={() => setActiveCategoryIdx(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-gray-50 text-amber-500 font-semibold shadow-sm"
                      : "text-gray-700 hover:bg-gray-50/50 hover:text-amber-500"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL: Subcategory Cards Scroll Container */}
        <div className="flex-1 relative flex flex-col h-full overflow-hidden">
          
          {/* Scroll Prev Button */}
          {showPrevBtn && (
            <button
              onClick={() => handleScroll("left")}
              className="absolute left-2 top-[38%] -translate-y-1/2 z-20 w-10 h-10 bg-white/95 hover:bg-amber-500 hover:text-white text-gray-800 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer border border-gray-100"
              aria-label="Scroll left"
            >
              <HiChevronLeft size={24} />
            </button>
          )}

          {/* Scroll Next Button */}
          {showNextBtn && (
            <button
              onClick={() => handleScroll("right")}
              className="absolute right-2 top-[38%] -translate-y-1/2 z-20 w-10 h-10 bg-white/95 hover:bg-amber-500 hover:text-white text-gray-800 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer border border-gray-100"
              aria-label="Scroll right"
            >
              <HiChevronRight size={24} />
            </button>
          )}

          {/* Cards Container */}
          <div
            ref={scrollContainerRef}
            onScroll={updateScrollState}
            key={`${activeCategoryIdx}-${isOpen}`}
            className="flex-1 flex gap-6 overflow-x-auto scroll-smooth pb-6 scrollbar-hide"
          >
            {activeCategory.subcategories.map((sub, index) => (
              <div
                key={sub.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="w-[230px] sm:w-[250px] shrink-0 bg-white border border-gray-100 rounded-[20px] overflow-hidden flex flex-col shadow-sm select-none fade-in-up-card"
              >
                {/* Image wrapper — named group scoped ONLY here */}
                <div className="group/img relative h-[135px] w-full overflow-hidden bg-gray-50 border-b border-gray-50 cursor-pointer">
                  <Image
                    src={sub.image}
                    alt={sub.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover/img:scale-110"
                    sizes="280px"
                  />
                </div>

                {/* Content Section — fully static, no hover effects */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-gray-800 text-[16px] mb-3">
                      {sub.title}
                    </h3>
                    <ul className="space-y-1.5 mb-6">
                      {sub.products.map((p, pi) => {
                        const matched = products.find((prod) =>
                          prod.title.toLowerCase().includes(p.toLowerCase()) ||
                          p.toLowerCase().includes(prod.title.toLowerCase())
                        );
                        const href = matched ? `/products/${matched.id}` : `/products/${encodeURIComponent(p.toLowerCase().replace(/ /g, "-"))}`;
                        return (
                          <li key={pi} className="text-sm">
                            <Link href={href} className="text-gray-500 hover:text-amber-500 transition-colors block cursor-pointer">
                              {p}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Explore Link pinned to bottom */}
                  <Link
                    href={`/products?category=${activeCategory.name}&sub=${sub.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-amber-500 transition-colors group/link mt-auto pointer-events-auto"
                  >
                    <span>Explore series</span>
                    <HiArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* BOTTOM SCROLL PROGRESS INDICATOR */}
          <div className="h-4 flex items-center justify-center w-full select-none mt-2">
            {activeCategory.subcategories.length > 3 && (
              <div className="w-32 h-[3px] bg-gray-100 rounded-full relative overflow-hidden">
                <div
                  className="absolute top-0 h-full bg-gray-800 rounded-full transition-all duration-200"
                  style={{
                    width: `${Math.max(20, 100 / (activeCategory.subcategories.length - 2))}%`,
                    left: `${(scrollProgress * (100 - Math.max(20, 100 / (activeCategory.subcategories.length - 2)))) / 100}%`
                  }}
                />
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
