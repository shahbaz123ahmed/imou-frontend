"use client";

import { useState, useEffect, useRef } from "react";
import {
  FolderTree,
  Tags,
  Package,
  Mail,
  MessageSquare,
  Loader2,
  TrendingUp,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

/* ─── animated number counter ─── */
function AnimatedNumber({ target, duration = 1200 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (target === 0) { setValue(0); return; }
    startRef.current = null;

    const step = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);           // ease-out-quart
      setValue(Math.round(eased * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };

    frameRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);

  return <>{value}</>;
}

/* ─── skeleton loader card ─── */
function SkeletonCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-6 border border-gray-100 h-[180px]">
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="h-12 w-12 rounded-xl bg-gray-100 animate-pulse mb-6" />
      <div className="h-10 w-20 rounded-lg bg-gray-100 animate-pulse mb-2" />
      <div className="h-4 w-32 rounded bg-gray-100 animate-pulse" />
      <style>{`@keyframes shimmer{to{transform:translateX(100%)}}`}</style>
    </div>
  );
}

/* ─── main component ─── */
export default function Dashboard() {
  const [stats, setStats] = useState({
    categories: 0,
    subcategories: 0,
    products: 0,
    enquiries: 0,
    contacts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [catRes, subRes, prodRes, enqRes, contRes] = await Promise.all([
          fetch("/api/admin/categories"),
          fetch("/api/admin/subcategories"),
          fetch("/api/admin/products"),
          fetch("/api/admin/enquiries"),
          fetch("/api/contact"),
        ]);

        const [categories, subcategories, products, enquiries, contacts] =
          await Promise.all([
            catRes.ok ? catRes.json() : [],
            subRes.ok ? subRes.json() : [],
            prodRes.ok ? prodRes.json() : [],
            enqRes.ok ? enqRes.json() : [],
            contRes.ok ? contRes.json() : [],
          ]);

        setStats({
          categories: categories.length || 0,
          subcategories: subcategories.length || 0,
          products: products.length || 0,
          enquiries: enquiries.length || 0,
          contacts: contacts.length || 0,
        });
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
        setTimeout(() => setMounted(true), 80);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Categories",
      subtitle: "Product categories",
      count: stats.categories,
      icon: FolderTree,
      gradient: "from-blue-500 to-blue-600",
      lightBg: "bg-blue-50",
      iconColor: "text-blue-600",
      ring: "ring-blue-100",
      link: "/admin/categories",
    },
    {
      title: "Subcategories",
      subtitle: "Nested classifications",
      count: stats.subcategories,
      icon: Tags,
      gradient: "from-violet-500 to-purple-600",
      lightBg: "bg-violet-50",
      iconColor: "text-violet-600",
      ring: "ring-violet-100",
      link: "/admin/subcategories",
    },
    {
      title: "Products",
      subtitle: "Total inventory",
      count: stats.products,
      icon: Package,
      gradient: "from-emerald-500 to-green-600",
      lightBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      ring: "ring-emerald-100",
      link: "/admin/products",
    },
    {
      title: "Enquiries",
      subtitle: "Customer requests",
      count: stats.enquiries,
      icon: Mail,
      gradient: "from-amber-500 to-orange-600",
      lightBg: "bg-amber-50",
      iconColor: "text-amber-600",
      ring: "ring-amber-100",
      link: "/admin/enquiries",
    },
    {
      title: "Messages",
      subtitle: "Contact submissions",
      count: stats.contacts,
      icon: MessageSquare,
      gradient: "from-rose-500 to-pink-600",
      lightBg: "bg-rose-50",
      iconColor: "text-rose-600",
      ring: "ring-rose-100",
      link: "/admin/contacts",
    },
  ];

  /* quick links for the sidebar panel */
  const quickLinks = [
    { label: "Add New Product", href: "/admin/products", color: "text-emerald-600 bg-emerald-50" },
    { label: "Create Category", href: "/admin/categories", color: "text-blue-600 bg-blue-50" },
    { label: "View Enquiries", href: "/admin/enquiries", color: "text-amber-600 bg-amber-50" },
    { label: "Read Messages", href: "/admin/contacts", color: "text-rose-600 bg-rose-50" },
  ];

  const totalItems =
    stats.categories + stats.subcategories + stats.products + stats.enquiries + stats.contacts;

  /* ── loading state ── */
  if (loading) {
    return (
      <div className="space-y-8">
        {/* header skeleton */}
        <div className="space-y-2">
          <div className="h-10 w-64 rounded-lg bg-gray-100 animate-pulse" />
          <div className="h-5 w-96 rounded bg-gray-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  /* ── main render ── */
  return (
    <div className="space-y-8">
      {/* ────── Header ────── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 shadow-md shadow-orange-200">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
              Dashboard
            </h1>
          </div>
          <p className="text-gray-500 text-sm pl-[46px]">
            Real-time overview of your store performance &amp; activity
          </p>
        </div>

        {/* total badge */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 shadow-sm self-start sm:self-auto">
          <TrendingUp className="h-4 w-4 text-emerald-500" />
          <span className="text-xs font-medium text-gray-500">Total Items</span>
          <span className="text-sm font-bold text-gray-900 tabular-nums">
            <AnimatedNumber target={totalItems} />
          </span>
        </div>
      </div>

      {/* ────── Stat Cards ────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        {statCards.map((stat, index) => (
          <Link href={stat.link} key={index} className="block group h-full">
            <div
              className={`
                relative overflow-hidden bg-white rounded-2xl border border-gray-100
                hover:shadow-xl hover:shadow-gray-200/60 hover:-translate-y-1.5
                transition-all duration-300 ease-out h-full
                ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
              `}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {/* top gradient bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} 
                  scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
              />

              <div className="p-6 flex flex-col justify-between h-full">
                {/* icon row */}
                <div className="flex justify-between items-start mb-5">
                  <div
                    className={`h-12 w-12 rounded-xl ${stat.lightBg} ring-4 ${stat.ring} 
                      flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 text-gray-300 group-hover:${stat.iconColor} 
                      group-hover:translate-x-0.5 transition-all duration-300`}
                  />
                </div>

                {/* number */}
                <div>
                  <p
                    className={`text-4xl font-extrabold tracking-tight text-gray-900 mb-1 
                      group-hover:bg-gradient-to-r ${stat.gradient} group-hover:bg-clip-text 
                      group-hover:text-transparent transition-all duration-300 tabular-nums`}
                  >
                    <AnimatedNumber target={stat.count} />
                  </p>
                  <h2 className="text-sm font-semibold text-gray-700">{stat.title}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">{stat.subtitle}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* ────── Bottom Panels ────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Quick Actions */}
        <div
          className={`lg:col-span-1 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm
            transition-all duration-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          style={{ transitionDelay: "450ms" }}
        >
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-5 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            {quickLinks.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="flex items-center justify-between px-4 py-3 rounded-xl border border-gray-100
                  hover:border-gray-200 hover:shadow-sm hover:-translate-y-0.5
                  transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full ${item.color.split(" ")[0].replace("text-", "bg-")}`}
                  />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                    {item.label}
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* Distribution Overview */}
        <div
          className={`lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm
            transition-all duration-500 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          style={{ transitionDelay: "550ms" }}
        >
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-5 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Content Distribution
          </h3>

          {totalItems === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Package className="h-10 w-10 mb-3 opacity-40" />
              <p className="text-sm">No data yet — start adding content</p>
            </div>
          ) : (
            <div className="space-y-4">
              {statCards.map((stat, i) => {
                const pct = totalItems > 0 ? (stat.count / totalItems) * 100 : 0;
                return (
                  <div key={i} className="group/row">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <stat.icon className={`h-4 w-4 ${stat.iconColor}`} />
                        <span className="text-sm font-medium text-gray-700">{stat.title}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-bold text-gray-900 tabular-nums">{stat.count}</span>
                        <span className="text-xs text-gray-400 tabular-nums w-10 text-right">
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${stat.gradient} 
                          transition-all duration-1000 ease-out`}
                        style={{
                          width: mounted ? `${pct}%` : "0%",
                          transitionDelay: `${600 + i * 120}ms`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ────── Footer Summary Strip ────── */}
      <div
        className={`flex items-center justify-between px-6 py-4 bg-gradient-to-r from-gray-900 to-gray-800 
          rounded-2xl text-white transition-all duration-500
          ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        style={{ transitionDelay: "700ms" }}
      >
        <div className="flex items-center gap-3">
          <Clock className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-400">Last synced just now</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          {statCards.map((stat, i) => (
            <div key={i} className="hidden sm:flex items-center gap-2">
              <stat.icon className={`h-3.5 w-3.5 opacity-60`} />
              <span className="text-gray-400">{stat.title}</span>
              <span className="font-bold tabular-nums">{stat.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}