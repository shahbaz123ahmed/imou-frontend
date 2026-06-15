"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

interface SlideItem {
  id: number;
  image: string;
  title: string;
}

interface SectionSliderProps {
  heading: string;
  subheading: string;
  slides: SlideItem[];
}

export default function SectionSlider({
  heading,
  subheading,
  slides,
}: SectionSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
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
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              {heading}
            </h2>
            <p className="text-muted mt-1 text-sm sm:text-base">
              {subheading}
            </p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrev}
              className={`w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                canScrollPrev
                  ? "hover:bg-gray-100 text-foreground"
                  : "opacity-30 cursor-not-allowed"
              }`}
              aria-label="Previous"
            >
              <HiChevronLeft size={20} />
            </button>
            <button
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className={`w-10 h-10 rounded-full border border-border flex items-center justify-center transition-all duration-200 cursor-pointer ${
                canScrollNext
                  ? "hover:bg-gray-100 text-foreground"
                  : "opacity-30 cursor-not-allowed"
              }`}
              aria-label="Next"
            >
              <HiChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="embla section-embla" ref={emblaRef}>
          <div className="embla__container -ml-2">
            {slides.map((slide) => (
              <div key={slide.id} className="embla__slide pl-4">
                <div className="group relative bg-white rounded-none overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground text-sm sm:text-base group-hover:text-accent transition-colors">
                      {slide.title}
                    </h3>
                    <p className="text-xs text-muted mt-1">View Details →</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
