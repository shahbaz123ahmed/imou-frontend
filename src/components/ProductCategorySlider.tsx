"use client";

import { useCallback, useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface CategoryItem {
  id: number;
  label: string;
  image: string;
  link: string;
}

const categories: CategoryItem[] = [
  {
    id: 1,
    label: "Wi-Fi-Indoor Cameras",
    image: "/products/wifi-indoor-camera.png",
    link: "/products?category=Cameras&sub=Wi-Fi-Indoor+Cameras",
  },
  {
    id: 2,
    label: "Wire-Free Cameras",
    image: "/products/wire-free-camera.png",
    link: "/products?category=Cameras&sub=Wire-Free+Cameras",
  },
  {
    id: 3,
    label: "Smart Doorbells",
    image: "/products/smart-doorbell.png",
    link: "/products?category=Doorbells+&+Door+Viewers&sub=Video+Doorbells",
  },
  {
    id: 4,
    label: "Smart Locks",
    image: "/products/smart-lock.png",
    link: "/products?category=Smart+Locks",
  },
  {
    id: 5,
    label: "Imou Link",
    image: "/products/imou-link.png",
    link: "/products?category=Imou+Link",
  },
  {
    id: 6,
    label: "Imou Robots",
    image: "/products/imou-robots.png",
    link: "/products?category=Imou+Robots",
  },
  {
    id: 7,
    label: "Wi-Fi-Outdoor Cameras",
    image: "/products/wifi-outdoor-camera.png",
    link: "/products?category=Cameras&sub=Wi-Fi-Outdoor+Cameras",
  },
  {
    id: 8,
    label: "4G Cameras",
    image: "/products/4g-camera.png",
    link: "/products?category=Cameras&sub=4G+Cameras",
  },
  {
    id: 9,
    label: "PoE Cameras",
    image: "/products/poe-camera.png",
    link: "/products?category=Cameras&sub=PoE+Cameras",
  },
  {
    id: 10,
    label: "Smart Door Viewers",
    image: "/products/smart-door-viewer.png",
    link: "/products?category=Doorbells+&+Door+Viewers&sub=Smart+Door+Viewers",
  },
  {
    id: 11,
    label: "Imou IoT",
    image: "/products/imou-iot.png",
    link: "/products?category=Imou+IoT",
  },
  {
    id: 12,
    label: "Accessories",
    image: "/products/accessories.png",
    link: "/products?category=Accessories",
  },
];

export default function ProductCategorySlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 2,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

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
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.link}
                className="min-w-0 flex-[0_0_45%] sm:flex-[0_0_30%] md:flex-[0_0_22%] lg:flex-[0_0_15.2%] flex flex-col items-center cursor-pointer group select-none"
              >
                {/* Gray Rounded Card Box */}
                <div className="w-full aspect-square rounded-2xl bg-[#f8f8f8] border border-gray-100/50 flex items-center justify-center p-6 transition-all duration-300 group-hover:bg-[#ededed] group-hover:scale-[1.03] group-hover:shadow-sm">
                  <div className="relative w-full h-full">
                    <Image
                      src={cat.image}
                      alt={cat.label}
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px"
                      priority={cat.id <= 6}
                    />
                  </div>
                </div>
                {/* Text Label Centered Below Card */}
                <span className="text-[13px] sm:text-[14px] font-semibold text-gray-800 text-center leading-snug tracking-tight mt-3 transition-colors duration-200 group-hover:text-amber-500">
                  {cat.label}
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
