"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { HiMenuAlt3, HiX, HiChevronDown } from "react-icons/hi";
import ProductsMegaMenu from "./ProductsMegaMenu";
import { megaMenuData } from "@/data/megaMenuData";
import { products } from "@/data/productsData";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Imou Protect", href: "/protect" },
  { label: "About Us", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navReady, setNavReady] = useState(false);

  // Products Mega Menu hover states (desktop)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Mobile Accordion states
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileActiveCategoryIdx, setMobileActiveCategoryIdx] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger navbar entrance animation on mount
  useEffect(() => {
    const t = setTimeout(() => setNavReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMobileActiveCategoryIdx(null);
    setMegaMenuOpen(false);
  }, [pathname]);

  // ONLY called from the Products nav link — opens the menu
  const openMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  // Called from the Products nav link on mouse leave — schedule close
  const scheduleClose = () => {
    closeTimerRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 120);
  };

  // Called from the dropdown area on mouse enter — cancels pending close
  // Does NOT open the menu — only keeps it open while cursor is inside
  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  // Immediately close — called when hovering other nav items
  const closeMenuNow = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaMenuOpen(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isTransparent = !scrolled && !mobileOpen && !megaMenuOpen;
  const isHome = pathname === "/";
  const useWhiteText = isTransparent && isHome;

  return (
    // Outer wrapper — fixed to viewport, z-50
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* ── Navbar bar ── */}
      <nav
        className={`transition-all duration-300 ${isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-white shadow-md border-b border-gray-100"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left side: Brand + Nav Links */}
            <div className="flex items-center gap-8">
              {/* Brand — slides in from left */}
              <div
                style={{
                  opacity: navReady ? 1 : 0,
                  transform: navReady ? "translateX(0)" : "translateX(-40px)",
                  transition: "opacity 0.6s cubic-bezier(0.25,1,0.5,1), transform 0.6s cubic-bezier(0.25,1,0.5,1)",
                }}
              >
                <Link href="/" className="flex items-center shrink-0">
                  <span
                    className="text-3xl font-bold tracking-tight"
                    style={{ color: "#E8A230" }}
                  >
                    imou
                  </span>
                </Link>
              </div>

              {/* Desktop Nav Links — each slides from left with stagger */}
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  const isProducts = link.label === "Products";
                  return (
                    <div
                      key={link.href}
                      onMouseEnter={isProducts ? openMenu : closeMenuNow}
                      onMouseLeave={isProducts ? scheduleClose : undefined}
                      style={{
                        opacity: navReady ? 1 : 0,
                        transform: navReady ? "translateX(0)" : "translateX(-32px)",
                        transition: `opacity 0.55s cubic-bezier(0.25,1,0.5,1) ${120 + idx * 60}ms, transform 0.55s cubic-bezier(0.25,1,0.5,1) ${120 + idx * 60}ms`,
                      }}
                    >
                      <Link
                        href={link.href}
                        className={`px-4 py-2 text-sm font-medium transition-colors duration-200 group flex items-center gap-1 ${isActive
                          ? useWhiteText
                            ? "text-amber-400"
                            : "text-amber-500"
                          : useWhiteText
                            ? "text-white hover:text-amber-400"
                            : "text-gray-900 hover:text-amber-500"
                          }`}
                      >
                        <span className="relative inline-flex items-center gap-1">
                          {link.label}
                          {isProducts && (
                            <HiChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${megaMenuOpen
                                ? "rotate-180 text-amber-500"
                                : "text-gray-400 group-hover:text-amber-500"
                                }`}
                            />
                          )}
                          <span
                            className={`absolute bottom-0 left-0 h-0.5 bg-amber-400 rounded-full transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
                              }`}
                          />
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right side: Contact Us button — slides in from right */}
            <div className="flex items-center gap-3" onMouseEnter={closeMenuNow}>
              {/* Contact Us Button */}
              <div
                style={{
                  opacity: navReady ? 1 : 0,
                  transform: navReady ? "translateX(0)" : "translateX(40px)",
                  transition: "opacity 0.6s cubic-bezier(0.25,1,0.5,1) 400ms, transform 0.6s cubic-bezier(0.25,1,0.5,1) 400ms",
                }}
              >
                <Link
                  href="/contact"
                  className={`hidden md:inline-flex px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 cursor-pointer border-2 ${useWhiteText
                    ? "border-white text-white hover:bg-amber-500 hover:border-amber-500 hover:text-white"
                    : "border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
                    }`}
                >
                  Contact Us
                </Link>
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg transition-colors cursor-pointer hover:bg-amber-50/20"
                style={{ color: "#E8A230" }}
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <HiX size={24} />
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ── Desktop Mega Menu ── */}
      {/* Wrapper is pointer-events-none when closed so invisible area never fires events */}
      {/* cancelClose (not openMenu) — cursor inside dropdown keeps it open but never opens it */}
      <div
        style={{ pointerEvents: megaMenuOpen ? "auto" : "none" }}
        onMouseEnter={cancelClose}
        onMouseLeave={scheduleClose}
      >
        <ProductsMegaMenu
          isOpen={megaMenuOpen}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        />
      </div>

      {/* ── Mobile Menu ── */}
      <div
        className={`md:hidden overflow-y-auto transition-all duration-300 ease-in-out ${mobileOpen
          ? "max-h-[80vh] opacity-100 border-t border-gray-100 shadow-lg"
          : "max-h-0 opacity-0 pointer-events-none"
          }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-1 bg-white">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            const animStyle: React.CSSProperties = {
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? "translateX(0)" : "translateX(80px)",
              transition: `opacity 0.6s ease ${100 + idx * 150}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${100 + idx * 150}ms`,
            };
            if (link.label === "Products") {
              return (
                <div key={link.href} className="space-y-1" style={animStyle}>
                  <div className="flex items-center justify-between w-full rounded-lg hover:bg-gray-50 transition-all duration-200">
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 text-left px-4 py-3 text-sm font-semibold text-gray-700 hover:text-amber-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setMobileProductsOpen(!mobileProductsOpen);
                      }}
                      className="p-3 hover:text-amber-500 transition-colors cursor-pointer"
                      aria-label="Toggle products menu"
                    >
                      <HiChevronDown
                        className={`w-5 h-5 transition-transform duration-200 ${mobileProductsOpen
                          ? "rotate-180 text-amber-500"
                          : "text-gray-400"
                          }`}
                      />
                    </button>
                  </div>

                  {/* Level 2: Categories accordion */}
                  <div
                    className={`pl-2 space-y-1 overflow-hidden transition-all duration-300 ease-in-out ${mobileProductsOpen
                      ? "max-h-[3000px] opacity-100 mt-1"
                      : "max-h-0 opacity-0 pointer-events-none"
                      }`}
                  >
                    {megaMenuData.map((category, cidx) => {
                      const isCatOpen = mobileActiveCategoryIdx === cidx;
                      return (
                        <div key={category.id} className="space-y-1">
                          <button
                            onClick={() =>
                              setMobileActiveCategoryIdx(isCatOpen ? null : cidx)
                            }
                            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${isCatOpen
                              ? "text-amber-500 bg-amber-50/50"
                              : "text-gray-500 hover:text-amber-500 hover:bg-gray-50/50"
                              }`}
                          >
                            <span>{category.name}</span>
                            <HiChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${isCatOpen
                                ? "rotate-180 text-amber-500"
                                : "text-gray-400"
                                }`}
                            />
                          </button>

                          {/* Level 3: Subcategories with product lists */}
                          <div
                            className={`pl-3 border-l border-gray-100 ml-4 space-y-4 overflow-hidden transition-all duration-300 ease-in-out ${isCatOpen
                              ? "max-h-[2000px] opacity-100 py-1.5"
                              : "max-h-0 opacity-0 pointer-events-none"
                              }`}
                          >
                            {category.subcategories.map((sub) => (
                              <div key={sub.id} className="flex items-start justify-between py-2 border-b border-gray-50/50 last:border-0">
                                <div className="space-y-1 flex-1">
                                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide block mt-1">
                                    {sub.title}
                                  </span>
                                  <div className="space-y-1.5 pl-2 border-l border-gray-100 mt-1">
                                    {sub.products.map((p, pi) => {
                                      const matched = products.find((prod) =>
                                        prod.title.toLowerCase().includes(p.toLowerCase()) ||
                                        p.toLowerCase().includes(prod.title.toLowerCase())
                                    );
                                    const href = matched ? `/products/${matched.id}` : `/products/${encodeURIComponent(p.toLowerCase().replace(/ /g, "-"))}`;
                                    return (
                                      <Link
                                        key={pi}
                                        href={href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block text-xs font-medium text-gray-600 hover:text-amber-500 transition-colors py-0.5 cursor-pointer"
                                      >
                                        {p}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                              {/* Small box of image on the right side */}
                              <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-gray-100 ml-4 shadow-sm relative self-center bg-gray-50">
                                <img
                                  src={sub.image}
                                  alt={sub.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                style={animStyle}
                className={`block px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${isActive
                  ? "text-amber-500 bg-amber-50"
                  : "text-gray-700 hover:text-amber-500 hover:bg-gray-50"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div
            className="pt-2"
            style={{
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? "translateX(0)" : "translateX(60px)",
              transition: `opacity 0.6s ease ${100 + navLinks.length * 150}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${100 + navLinks.length * 150}ms`,
            }}
          >
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block mx-4 px-4 py-3 text-center text-sm font-semibold rounded-full border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
