"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  HiGlobeAlt,
  HiShieldCheck,
  HiLightningBolt,
  HiHeart,
  HiUserGroup,
  HiStar,
  HiArrowRight,
  HiCheckCircle,
  HiBadgeCheck,
  HiCamera,
  HiChip,
} from "react-icons/hi";

/* ─────────── Hook: returns true when ref element enters viewport ─────────── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─────────── Animated counter ─────────── */
function Counter({
  to,
  suffix = "",
  inView,
}: {
  to: number;
  suffix?: string;
  inView: boolean;
}) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const dur = 2000;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(step);
      else setVal(to);
    };
    requestAnimationFrame(step);
  }, [inView, to]);
  return <span>{val}{suffix}</span>;
}

/* ─────────── Data ─────────── */
const stats = [
  { to: 150, suffix: "+", label: "Countries" },
  { to: 100, suffix: "M+", label: "Active Users" },
  { to: 500, suffix: "+", label: "Products" },
  { to: 12, suffix: "+", label: "Years of Innovation" },
];

const values = [
  {
    icon: HiShieldCheck,
    title: "Trust & Security",
    desc: "Secure by design, tested to the highest global standards. Your privacy is always our top priority.",
    iconBg: "bg-amber-50 group-hover:bg-amber-500",
    iconColor: "text-amber-500 group-hover:text-white",
  },
  {
    icon: HiLightningBolt,
    title: "Innovation First",
    desc: "From AI-powered detection to solar-powered cameras — we push the boundary of what smart security can do.",
    iconBg: "bg-sky-50 group-hover:bg-sky-500",
    iconColor: "text-sky-500 group-hover:text-white",
  },
  {
    icon: HiHeart,
    title: "People-Centered",
    desc: "Every design starts with the user. Intuitive apps, accessible setups, and products that fit real life.",
    iconBg: "bg-rose-50 group-hover:bg-rose-500",
    iconColor: "text-rose-500 group-hover:text-white",
  },
  {
    icon: HiGlobeAlt,
    title: "Global Reach",
    desc: "Serving 150+ countries with localized experiences and support in every major language.",
    iconBg: "bg-emerald-50 group-hover:bg-emerald-500",
    iconColor: "text-emerald-500 group-hover:text-white",
  },
  {
    icon: HiUserGroup,
    title: "Community",
    desc: "100 million families trust imou every day. We honor that trust through continuous improvement.",
    iconBg: "bg-violet-50 group-hover:bg-violet-500",
    iconColor: "text-violet-500 group-hover:text-white",
  },
  {
    icon: HiStar,
    title: "Quality",
    desc: "Rigorous testing, premium materials and multi-year software support on every product we ship.",
    iconBg: "bg-orange-50 group-hover:bg-orange-500",
    iconColor: "text-orange-500 group-hover:text-white",
  },
];

const milestones = [
  {
    year: "2012",
    icon: HiBadgeCheck,
    title: "Founded in Hangzhou",
    desc: "imou is established as a dedicated smart home security brand within the Dahua Technology ecosystem.",
  },
  {
    year: "2015",
    icon: HiUserGroup,
    title: "First Million Users",
    desc: "The imou app crosses 1 million active users as our Wi-Fi camera lineup expands across Asia and Europe.",
  },
  {
    year: "2018",
    icon: HiChip,
    title: "AI Integration",
    desc: "We launch our first AI-powered camera with on-device human detection — setting a new industry standard.",
  },
  {
    year: "2020",
    icon: HiCamera,
    title: "Solar & Wire-Free Era",
    desc: "The Cell Go Solar launches, making fully wire-free outdoor security accessible to mainstream consumers.",
  },
  {
    year: "2022",
    icon: HiGlobeAlt,
    title: "100 Million Users",
    desc: "imou crosses 100M active users, cementing its place as one of the world's most trusted security brands.",
  },
  {
    year: "2024",
    icon: HiStar,
    title: "Whole-Home Ecosystem",
    desc: "Expanding into smart locks, doorbells, robots and IoT sensors — the complete connected-home platform.",
  },
];

const awards = [
  { name: "CES Innovation Award", year: "2023" },
  { name: "Red Dot Design Award", year: "2022" },
  { name: "Good Design Award", year: "2023" },
  { name: "iF Design Award", year: "2024" },
  { name: "TIME Best Inventions", year: "2023" },
  { name: "Forbes Smart Home Brand", year: "2024" },
];

/* ─────────── Page ─────────── */
export default function AboutPage() {
  /* Hero entrance */
  const [heroReady, setHeroReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  /* Per-section inView hooks */
  const statsSection    = useInView(0.15);
  const missionText     = useInView(0.15);
  const missionImg      = useInView(0.15);
  const valuesHeading   = useInView(0.15);
  const valuesGrid      = useInView(0.05);   // trigger early so cards are visible
  const timelineHeading = useInView(0.15);
  const timelineList    = useInView(0.05);
  const awardsHeading   = useInView(0.15);
  const awardsGrid      = useInView(0.05);
  const ctaSection      = useInView(0.15);

  return (
    <>
      {/* ════════════════════════════
          HERO — Image Banner
      ════════════════════════════ */}
      <section className="relative w-full h-72 sm:h-96 md:h-[28rem] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1600&q=80"
          alt="About imou"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient — heavier at bottom for mobile, left for desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/70 sm:bg-gradient-to-r sm:from-black/75 sm:via-black/40 sm:to-black/10" />
        {/* Mobile: heading bottom-left | Desktop: full left-aligned content */}
        <div className="absolute inset-0 flex flex-col justify-end sm:justify-center px-5 sm:px-16 md:px-24 pb-5 sm:pb-0 sm:pt-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold rounded-full mb-5 tracking-widest uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            WHO WE ARE
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-0 sm:mb-4 drop-shadow-lg">
            Securing the world, <br className="block sm:hidden" />
            <span className="text-amber-400">one home at a time.</span>
          </h1>
          <p className="hidden sm:block text-white/80 max-w-xl text-sm sm:text-base drop-shadow mt-2">
            Since 2012, imou has been building intelligent security products that protect what matters most. Today, 100 million users in 150+ countries trust us every single day.
          </p>
        </div>
      </section>

      {/* ════════════════════════════
          STATS
      ════════════════════════════ */}
      <section className="py-16 bg-gray-50">
        <div
          ref={statsSection.ref}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-amber-200 transition-all duration-500 group"
              style={{
                opacity: statsSection.inView ? 1 : 0,
                transform: statsSection.inView ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.6s ease ${i * 80}ms, transform 0.6s ease ${i * 80}ms`,
              }}
            >
              <p className="text-4xl sm:text-5xl font-black text-amber-500 mb-1 group-hover:scale-110 transition-transform duration-300 inline-block">
                <Counter to={s.to} suffix={s.suffix} inView={statsSection.inView} />
              </p>
              <p className="text-sm text-gray-500 font-medium">{s.label}</p>
              <div
                className="mt-3 mx-auto h-0.5 bg-amber-400 rounded-full"
                style={{
                  width: statsSection.inView ? "48px" : "0px",
                  transition: `width 0.8s ease ${i * 150 + 600}ms`,
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════
          MISSION SPLIT
      ════════════════════════════ */}
      <section className="py-24 sm:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          {/* Text — slides from left */}
          <div
            ref={missionText.ref}
            style={{
              opacity: missionText.inView ? 1 : 0,
              transform: missionText.inView ? "translateX(0)" : "translateX(-48px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 text-xs font-bold rounded-full mb-6 tracking-wider uppercase">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Technology that{" "}
              <span className="relative inline-block">
                <span className="text-amber-500">empowers</span>
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-200 rounded-full" />
              </span>{" "}
              people
            </h2>
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed mb-5">
              Our mission is to make intelligent security simple, affordable, and
              trustworthy for families and businesses everywhere. Peace of mind
              should be a right — not a luxury.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              From a tiny apartment in Hangzhou to serving 100 million users
              worldwide, imou has grown by staying obsessively focused on the
              people who rely on our products every day.
            </p>
            <ul className="space-y-3">
              {[
                "AI-powered technology accessible to all",
                "Transparent privacy practices, always",
                "Continuous improvement through user feedback",
                "Sustainable long-term software support",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                  <HiCheckCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Image — slides from right */}
          <div
            ref={missionImg.ref}
            className="hidden lg:block"
            style={{
              opacity: missionImg.inView ? 1 : 0,
              transform: missionImg.inView ? "translateX(0)" : "translateX(48px)",
              transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
            }}
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-amber-100">
                <img
                  src="https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?auto=format&fit=crop&w=800&q=80"
                  alt="imou outdoor camera"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/15 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white border border-gray-100 rounded-2xl shadow-xl p-5 max-w-[260px]">
                <p className="text-sm font-semibold text-gray-800 leading-snug mb-2">
                  &ldquo;Security should feel invisible until you need it.&rdquo;
                </p>
                <p className="text-xs text-amber-500 font-bold">— imou Design Principle</p>
              </div>
              <div className="absolute -top-4 -right-4 bg-amber-500 text-white rounded-2xl p-4 shadow-lg text-center">
                <p className="text-2xl font-black leading-none">150+</p>
                <p className="text-xs font-semibold mt-0.5 opacity-90">Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          CORE VALUES — Bento redesign
      ════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div
            ref={valuesHeading.ref}
            className="mb-14"
            style={{
              opacity: valuesHeading.inView ? 1 : 0,
              transform: valuesHeading.inView ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 text-xs font-bold rounded-full mb-4 tracking-wider uppercase">
              Core Values
            </span>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                What we <span className="text-amber-500">stand for</span>
              </h2>
              <p className="text-gray-400 max-w-xs text-sm md:text-right">
                Six principles that guide every product, policy, and interaction at imou.
              </p>
            </div>
            <div className="mt-4 h-px bg-gray-100" />
          </div>

          {/* Bento grid */}
          <div ref={valuesGrid.ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => {
              const nums = ["01","02","03","04","05","06"];

              // Top border color (always visible)
              const topBorder = [
                "border-amber-400",
                "border-sky-400",
                "border-rose-400",
                "border-emerald-400",
                "border-violet-400",
                "border-orange-400",
              ];

              // Left accent bar (slides in on hover)
              const leftBar = [
                "bg-amber-400",
                "bg-sky-400",
                "bg-rose-400",
                "bg-emerald-400",
                "bg-violet-400",
                "bg-orange-400",
              ];

              // Icon box fill on hover
              const iconBoxHover = [
                "group-hover:bg-amber-500",
                "group-hover:bg-sky-500",
                "group-hover:bg-rose-500",
                "group-hover:bg-emerald-500",
                "group-hover:bg-violet-500",
                "group-hover:bg-orange-500",
              ];

              // Icon color (stays same base, turns white on hover)
              const iconBase = [
                "text-amber-500",
                "text-sky-500",
                "text-rose-500",
                "text-emerald-500",
                "text-violet-500",
                "text-orange-500",
              ];

              // Title color on hover
              const titleHover = [
                "group-hover:text-amber-500",
                "group-hover:text-sky-500",
                "group-hover:text-rose-500",
                "group-hover:text-emerald-500",
                "group-hover:text-violet-500",
                "group-hover:text-orange-500",
              ];

              // Number watermark tint on hover
              const numHover = [
                "group-hover:text-amber-100",
                "group-hover:text-sky-100",
                "group-hover:text-rose-100",
                "group-hover:text-emerald-100",
                "group-hover:text-violet-100",
                "group-hover:text-orange-100",
              ];

              // Shadow tint on hover
              const shadowHover = [
                "hover:shadow-amber-100",
                "hover:shadow-sky-100",
                "hover:shadow-rose-100",
                "hover:shadow-emerald-100",
                "hover:shadow-violet-100",
                "hover:shadow-orange-100",
              ];

              return (
                <div
                  key={i}
                  className={`group relative overflow-hidden rounded-2xl bg-white border border-gray-100 border-t-4 p-7 cursor-default hover:shadow-xl hover:-translate-y-1.5 hover:border-gray-200 ${topBorder[i]} ${shadowHover[i]}`}
                  style={{
                    opacity: valuesGrid.inView ? 1 : 0,
                    transform: valuesGrid.inView ? "translateY(0)" : "translateY(40px)",
                    transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms, box-shadow 0.3s, translate 0.3s`,
                  }}
                >
                  {/* Left accent bar — slides in from left on hover */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl ${leftBar[i]} transition-all duration-300 opacity-0 group-hover:opacity-100`}
                  />

                  {/* Number watermark — stays visible but shifts tint */}
                  <span
                    aria-hidden
                    className={`absolute -bottom-3 -right-2 text-[80px] font-black text-gray-100 leading-none select-none transition-colors duration-300 ${numHover[i]}`}
                  >
                    {nums[i]}
                  </span>

                  {/* Icon box */}
                  <div className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-gray-50 border border-gray-100 transition-all duration-300 ${iconBoxHover[i]}`}>
                    <v.icon className={`w-6 h-6 transition-colors duration-300 ${iconBase[i]} group-hover:text-white`} />
                  </div>

                  {/* Title */}
                  <h3 className={`relative z-10 text-base font-bold text-gray-900 mb-2 transition-colors duration-300 ${titleHover[i]}`}>
                    {v.title}
                  </h3>

                  {/* Description — always readable */}
                  <p className="relative z-10 text-sm text-gray-500 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          TIMELINE — Left-strip redesign
      ════════════════════════════ */}
      <section className="py-24 sm:py-32 bg-gray-50 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div
            ref={timelineHeading.ref}
            className="mb-16"
            style={{
              opacity: timelineHeading.inView ? 1 : 0,
              transform: timelineHeading.inView ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 text-xs font-bold rounded-full mb-4 tracking-wider uppercase">
              Our Journey
            </span>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900">
                12 years of <span className="text-amber-500">milestones</span>
              </h2>
              <p className="text-gray-400 max-w-xs text-sm">
                From a startup in Hangzhou to a global security leader.
              </p>
            </div>
            <div className="mt-4 h-px bg-gray-200" />
          </div>

          {/* Timeline list */}
          <div ref={timelineList.ref} className="relative pl-0 sm:pl-8">
            {/* Left amber strip */}
            <div
              className="absolute left-0 top-0 w-1 rounded-full hidden sm:block"
              style={{
                bottom: 0,
                background: "linear-gradient(to bottom, #fbbf24, #f59e0b, #fbbf24)",
                opacity: timelineList.inView ? 1 : 0,
                transition: "opacity 0.8s ease 0.2s",
              }}
            />

            <div className="space-y-6">
              {milestones.map((m, i) => {
                const delay = i * 110;
                return (
                  <div
                    key={i}
                    className="relative"
                    style={{
                      opacity: timelineList.inView ? 1 : 0,
                      transform: timelineList.inView ? "translateX(0)" : "translateX(-32px)",
                      transition: `opacity 0.55s ease ${delay}ms, transform 0.55s ease ${delay}ms`,
                    }}
                  >
                    {/* Dot on the left strip */}
                    <div
                      className="hidden sm:flex absolute -left-[42px] top-7 w-5 h-5 rounded-full bg-amber-500 border-4 border-gray-50 shadow shadow-amber-200 items-center justify-center z-10"
                      style={{
                        transform: `scale(${timelineList.inView ? 1 : 0})`,
                        transition: `transform 0.4s ease ${delay + 150}ms`,
                      }}
                    />

                    <div className="group flex gap-5 p-6 bg-white rounded-2xl border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300 cursor-default overflow-hidden">
                      {/* Giant faded year */}
                      <span
                        aria-hidden
                        className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 text-[72px] font-black text-gray-50 group-hover:text-amber-50 leading-none select-none transition-colors duration-300"
                      >
                        {m.year}
                      </span>

                      {/* Icon col */}
                      <div className="shrink-0 flex flex-col items-center gap-1 pt-1">
                        <div className="w-11 h-11 rounded-xl bg-amber-50 group-hover:bg-amber-500 flex items-center justify-center transition-colors duration-300">
                          <m.icon className="w-5 h-5 text-amber-500 group-hover:text-white transition-colors duration-300" />
                        </div>
                        <span className="text-[10px] font-black text-amber-500 tracking-widest">{m.year}</span>
                      </div>

                      {/* Content */}
                      <div className="relative z-10">
                        <h3 className="text-gray-900 font-bold text-base sm:text-lg mb-1.5 group-hover:text-amber-500 transition-colors duration-300">
                          {m.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xl">{m.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          AWARDS — showcase redesign
      ════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading row */}
          <div
            ref={awardsHeading.ref}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
            style={{
              opacity: awardsHeading.inView ? 1 : 0,
              transform: awardsHeading.inView ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div>
              <span className="inline-block px-4 py-1.5 bg-amber-50 text-amber-600 text-xs font-bold rounded-full mb-4 tracking-wider uppercase">
                Recognition
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
                Award-winning design
              </h2>
            </div>
            <p className="text-gray-400 max-w-xs text-sm">
              Recognized by the world&apos;s most prestigious design and technology institutions.
            </p>
          </div>

          {/* Featured banner */}
          <div
            style={{
              opacity: awardsGrid.inView ? 1 : 0,
              transform: awardsGrid.inView ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.5s ease, transform 0.5s ease",
            }}
          >
            <div className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 p-6 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                  <HiStar className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-white font-black text-xl">6 Global Design Awards</p>
                  <p className="text-amber-100 text-sm">Spanning 2022–2024 across CES, Red Dot, iF, and more</p>
                </div>
              </div>
              <span className="shrink-0 px-5 py-2 bg-white text-amber-600 font-bold text-sm rounded-full">
                World-class excellence
              </span>
            </div>
          </div>

          {/* Award cards */}
          <div ref={awardsGrid.ref} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {awards.map((award, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1.5 cursor-default transition-all duration-300"
                style={{
                  opacity: awardsGrid.inView ? 1 : 0,
                  transform: awardsGrid.inView ? "translateY(0)" : "translateY(32px)",
                  transition: `opacity 0.5s ease ${i * 70}ms, transform 0.5s ease ${i * 70}ms, box-shadow 0.3s, translate 0.3s`,
                }}
              >
                {/* Gold top bar */}
                <div className="h-1 w-full bg-gradient-to-r from-amber-400 to-amber-500 group-hover:from-amber-500 group-hover:to-yellow-400 transition-all duration-300" />
                <div className="p-5 text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-amber-50 group-hover:bg-amber-500 flex items-center justify-center transition-all duration-300">
                    <HiStar className="w-6 h-6 text-amber-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="text-xs text-gray-800 font-bold leading-tight mb-2">{award.name}</p>
                  <span className="inline-block px-2 py-0.5 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-full">
                    {award.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          CTA
      ════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={ctaSection.ref}
            style={{
              opacity: ctaSection.inView ? 1 : 0,
              transform: ctaSection.inView ? "scale(1)" : "scale(0.94)",
              transition: "opacity 0.65s ease, transform 0.65s ease",
            }}
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-amber-500 to-amber-600 p-12 sm:p-16 text-center overflow-hidden shadow-2xl shadow-amber-200">
              <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-xs font-bold rounded-full mb-6 tracking-wider uppercase">
                  Join 100M+ Users
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
                  Ready to secure your world?
                </h2>
                <p className="text-amber-100 text-base sm:text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                  Discover the full imou range — cameras, smart locks, doorbells, and
                  more — designed to keep every corner of your life protected.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-amber-600 font-black rounded-full hover:bg-amber-50 transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    Shop Products <HiArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white transition-all duration-300"
                  >
                    Talk to Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
