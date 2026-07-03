"use client";

import { useCallback, useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

export default function ProductCategorySlider() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 2,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/admin/categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  if (loading || categories.length === 0) return null;

  return (
    <section className="bg-white pt-16 sm:pt-20 pb-8 sm:pb-12 border-b border-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
          Powering Smart Security with Intelligence
        </h2>
        <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
          Experience intelligent security designed to protect what matters — seamlessly, effortlessly, and always connected.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Prev arrow */}
        <button
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          className={`absolute left-0 lg:left-[-22px] top-[38%] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#bebebe] hover:bg-gray-400 text-white flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer ${
            canScrollPrev ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
          }`}
          aria-label="Previous category"
        >
          <HiChevronLeft size={24} />
        </button>

        {/* Carousel */}
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="flex gap-4 sm:gap-6">
            {categories.map((cat, idx) => (
              <Link
                key={cat._id}
                href={`/products?category=${cat.name}`}
                className="min-w-0 flex-[0_0_45%] sm:flex-[0_0_30%] md:flex-[0_0_22%] lg:flex-[0_0_15.2%] flex flex-col items-center cursor-pointer group select-none"
              >
                {/* Gray Rounded Card Box */}
                <div className="w-full aspect-square rounded-2xl bg-[#f8f8f8] border border-gray-100/50 flex items-center justify-center p-6 transition-all duration-300 group-hover:bg-[#ededed] group-hover:scale-[1.03] group-hover:shadow-sm">
                  <div className="relative w-full h-full">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px"
                        priority={idx <= 6}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200 rounded" />
                    )}
                  </div>
                </div>
                {/* Text Label Centered Below Card */}
                <span className="text-[13px] sm:text-[14px] font-semibold text-gray-800 text-center leading-snug tracking-tight mt-3 transition-colors duration-200 group-hover:text-amber-500">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Next arrow */}
        <button
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          className={`absolute right-0 lg:right-[-22px] top-[38%] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-[#bebebe] hover:bg-gray-400 text-white flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer ${
            canScrollNext ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
          }`}
          aria-label="Next category"
        >
          <HiChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
