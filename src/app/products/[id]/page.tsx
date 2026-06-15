"use client";

import { use, useState, useEffect, useRef } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HiStar, HiArrowLeft, HiCheck, HiX } from "react-icons/hi";
import { products } from "@/data/productsData";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  // Try to find product by numeric ID
  let product = products.find((p) => p.id === Number(id));

  // If not found by ID, try to find by matching title slug
  if (!product) {
    const cleanId = decodeURIComponent(id).toLowerCase().replace(/-/g, " ");
    product = products.find((p) => 
      p.title.toLowerCase() === cleanId || 
      p.title.toLowerCase().includes(cleanId) || 
      cleanId.includes(p.title.toLowerCase())
    );
  }

  // If still not found, dynamically construct a high-fidelity mock product
  if (!product) {
    const title = decodeURIComponent(id)
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    let category = "Indoor";
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes("outdoor") || lowerTitle.includes("bullet") || lowerTitle.includes("floodlight")) {
      category = "Outdoor";
    } else if (lowerTitle.includes("wire-free") || lowerTitle.includes("battery") || lowerTitle.includes("solar") || lowerTitle.includes("cell")) {
      category = "Wire-Free";
    } else if (lowerTitle.includes("sensor")) {
      category = "Sensors";
    } else if (lowerTitle.includes("doorbell") || lowerTitle.includes("viewer")) {
      category = "Doorbell";
    } else if (lowerTitle.includes("lock")) {
      category = "Smart Locks";
    } else if (lowerTitle.includes("router") || lowerTitle.includes("mesh")) {
      category = "Imou Link";
    } else if (lowerTitle.includes("vacuum") || lowerTitle.includes("robot")) {
      category = "Imou Robots";
    } else if (lowerTitle.includes("bulb") || lowerTitle.includes("strip") || lowerTitle.includes("lighting")) {
      category = "Imou IoT";
    } else if (lowerTitle.includes("kit") || lowerTitle.includes("cable") || lowerTitle.includes("card") || lowerTitle.includes("mount") || lowerTitle.includes("cover")) {
      category = "Accessories";
    }

    product = {
      id: 999,
      title: title,
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&h=600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&h=600&q=80",
        "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&h=600&q=80",
        "https://images.unsplash.com/photo-1522273400909-fd1a8f77637e?auto=format&fit=crop&w=600&h=600&q=80"
      ],
      description: `Premium high-performance ${title} designed for seamless integration and reliable operation.`,
      longDescription: `The ${title} represents the pinnacle of modern smart home hardware. Built with durable, high-quality materials and engineered for longevity, it offers simple plug-and-play installation and connects directly with your existing Imou ecosystem. Enjoy complete peace of mind with intelligent processing, energy efficiency, and modern design aesthetics that blend beautifully into any environment.`,
      category: category,
      price: "$99.99",
      rating: 4.8,
      reviews: 142,
      inStock: true,
      specs: [
        { label: "Product Name", value: title },
        { label: "Category", value: category },
        { label: "Connectivity", value: "Smart Sync / Wi-Fi" },
        { label: "Status", value: "Available" },
        { label: "Installation", value: "Simple, under 5 minutes" },
        { label: "Power Source", value: "Eco-friendly Rechargeable / DC" }
      ],
      features: [
        "Premium build quality and durability",
        "Seamless integration with the Imou App",
        "Intelligent power-saving technology",
        "Modern and minimalist aesthetics"
      ]
    };
  }

  const [activeImage, setActiveImage] = useState(0);
  const [fadingIn, setFadingIn] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    quantity: "1",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setIsModalOpen(false);
        setFormData({ name: "", email: "", quantity: "1", message: "" });
      }, 2500);
    }, 1500);
  };

  // Auto-advance gallery if multiple images
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (product.gallery.length <= 1) return;
    timerRef.current = setInterval(() => {
      setFadingIn(false);
      setTimeout(() => {
        setActiveImage((prev) => (prev + 1) % product.gallery.length);
        setFadingIn(true);
      }, 1000);
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.gallery.length]);

  const handleThumbClick = (idx: number) => {
    setFadingIn(false);
    setTimeout(() => {
      setActiveImage(idx);
      setFadingIn(true);
    }, 800);
    startTimer(); // reset auto-cycle
  };

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <>
      {/* ── Breadcrumb ── */}
      <nav className="bg-gray-50 border-b border-gray-100 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-500 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate">{product.title}</span>
        </div>
      </nav>

      {/* ── Main Product Section ── */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* ── LEFT: Image Gallery ── */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
                <Image
                  src={product.gallery[activeImage]}
                  alt={product.title}
                  fill
                  className="object-contain p-6 bg-white"
                  style={{
                    opacity: fadingIn ? 1 : 0,
                    transition: "opacity 1.2s ease-in-out",
                  }}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-full shadow">
                    {product.badge}
                  </span>
                )}
                {/* Slide indicator dots */}
                {product.gallery.length > 1 && (
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                    {product.gallery.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleThumbClick(idx)}
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          activeImage === idx ? "bg-white w-4" : "bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              <div className="flex gap-3 overflow-x-auto pb-1">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleThumbClick(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-200 cursor-pointer ${
                      activeImage === idx
                        ? "border-amber-500 shadow-md shadow-amber-100"
                        : "border-gray-200 hover:border-amber-300"
                    }`}
                  >
                    <Image src={img} alt={`${product.title} view ${idx + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Product Info ── */}
            <div className="space-y-6">
              {/* Category & Badge */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                {!product.inStock && (
                  <span className="text-xs font-semibold text-red-500 bg-red-50 px-3 py-1 rounded-full">Out of Stock</span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <HiStar
                      key={star}
                      className={`w-5 h-5 ${star <= Math.round(product.rating) ? "text-amber-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                <span className="text-sm text-gray-400">({product.reviews.toLocaleString()} reviews)</span>
              </div>

              {/* Short Description */}
              <p className="text-gray-600 text-base leading-relaxed">{product.description}</p>

              {/* Features List */}
              <ul className="space-y-2.5 pt-2">
                {[
                  "1080p Full HD clarity",
                  "10m infrared night vision",
                  "Free 24-hour cloud storage",
                  "Simple 2-minute setup"
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <HiCheck className="w-3.5 h-3.5 text-green-600" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="pt-2 flex justify-start">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-md shadow-amber-200 cursor-pointer text-xs tracking-wide uppercase"
                >
                  Product ENQUIRY
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tabs: Overview / Specs / Reviews ── */}
      <section className="border-t border-gray-100 bg-white sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {(["overview", "specs", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-200 cursor-pointer capitalize ${
                  activeTab === tab
                    ? "border-amber-500 text-amber-500"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tab Content ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Overview */}
          {activeTab === "overview" && (
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-4">Product Overview</h2>
                <p className="text-gray-600 leading-relaxed text-base mb-8">{product.longDescription}</p>
                <h3 className="text-lg font-bold text-gray-900 mb-4">All Features</h3>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6">
                  {product.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                        <HiCheck className="w-3 h-3 text-amber-600" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative rounded-3xl overflow-hidden aspect-video bg-gray-50 border border-gray-100 shadow-sm">
                <Image
                  src={product.gallery[1] ?? product.gallery[0]}
                  alt={product.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          )}

          {/* Specs */}
          {activeTab === "specs" && (
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-2xl font-black text-gray-900 mb-6">Specifications</h2>
                <div className="rounded-2xl border border-gray-100 overflow-hidden">
                  {product.specs.map((spec, idx) => (
                    <div
                      key={spec.label}
                      className={`flex items-center gap-4 px-6 py-4 ${idx % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                    >
                      <span className="w-40 text-sm font-semibold text-gray-500 shrink-0">{spec.label}</span>
                      <span className="text-sm text-gray-900 font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden aspect-video bg-gray-50 border border-gray-100 shadow-sm">
                <Image
                  src={product.gallery[2] ?? product.gallery[0]}
                  alt={`${product.title} specifications`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          )}

          {/* Reviews */}
          {activeTab === "reviews" && (
            <div className="max-w-3xl">
              <div className="flex items-center gap-6 mb-8">
                <div className="text-center">
                  <p className="text-6xl font-black text-gray-900">{product.rating}</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <HiStar key={s} className={`w-5 h-5 ${s <= Math.round(product.rating) ? "text-amber-400" : "text-gray-200"}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{product.reviews.toLocaleString()} reviews</p>
                </div>
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const pct = star === 5 ? 68 : star === 4 ? 22 : star === 3 ? 7 : star === 2 ? 2 : 1;
                    return (
                      <div key={star} className="flex items-center gap-3">
                        <span className="text-xs text-gray-500 w-4">{star}</span>
                        <HiStar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 w-7 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="space-y-5">
                {[
                  { name: "Sarah K.", rating: 5, date: "2 weeks ago", text: "Absolutely love this camera! Setup was incredibly easy and the image quality is stunning. The AI detection is very accurate — I've had zero false alarms.", avatar: "S" },
                  { name: "Michael R.", rating: 5, date: "1 month ago", text: "Best purchase I've made for home security. The night vision is crystal clear and the app is intuitive. Highly recommend.", avatar: "M" },
                  { name: "Priya T.", rating: 4, date: "3 weeks ago", text: "Great camera overall. Setup took under 5 minutes. Would give 5 stars but the cloud subscription price could be lower. Still very happy with the purchase.", avatar: "P" },
                ].map((review) => (
                  <div key={review.name} className="p-5 rounded-2xl border border-gray-100 bg-gray-50/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {review.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.date}</p>
                      </div>
                      <div className="ml-auto flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <HiStar key={s} className={`w-4 h-4 ${s <= review.rating ? "text-amber-400" : "text-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Related Products ── */}
      {related.length > 0 && (
        <section className="py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-gray-900 mb-8">
              Related <span className="text-amber-500">Products</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.id}`}
                  className="group bg-white rounded-2xl border border-gray-100 overflow-hidden"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <Image
                      src={rel.image}
                      alt={rel.title}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    {rel.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-white text-xs font-bold rounded-full">
                        {rel.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-amber-500 font-semibold uppercase tracking-wider">{rel.category}</span>
                    <h3 className="font-bold text-gray-900 mt-1 mb-1 group-hover:text-amber-500 transition-colors text-sm">
                      {rel.title}
                    </h3>
                    <div className="flex items-center justify-end mt-3">
                      <span className="text-xs text-amber-500 font-semibold">View Details →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Back to Products ── */}
      <section className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-amber-500 transition-colors"
          >
            <HiArrowLeft className="w-4 h-4" />
            Back to All Products
          </Link>
        </div>
      </section>

      {/* ── Enquiry Modal ── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with blur & fade animation */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-backdrop cursor-pointer"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Content Box with zoom/fade entrance animation */}
          <div className="relative bg-[#fcf9f5] rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100/50 z-10 animate-modal">
            {/* Header banner/gradient */}
            <div className="bg-[#1e293b] px-6 py-7 text-white relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <HiX className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-extrabold tracking-widest text-[#f8fafc]">BUY NOW</h2>
              <p className="text-xs text-amber-400 font-semibold mt-1 uppercase tracking-wide">Product Inquiry Form</p>
            </div>

            {/* Form */}
            {!isSubmitted ? (
              <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Product</label>
                    <input
                      type="text"
                      disabled
                      value={product.title}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-100 text-sm text-gray-500 cursor-not-allowed font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Quantity</label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      placeholder="Quantity"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Message"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-300 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-amber-200 cursor-pointer text-sm tracking-wide uppercase mt-2 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : "Send"}
                </button>
              </form>
            ) : (
              <div className="p-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-2 border border-green-100 shadow-sm shadow-green-50">
                  <HiCheck className="w-8 h-8 animate-bounce" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Inquiry Sent!</h3>
                <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
                  Thank you for your interest. We will review your inquiry and get in touch with you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Custom Animations Styles ── */}
      <style>{`
        @keyframes backdropFadeIn {
          from { opacity: 0; backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(6px); }
        }
        @keyframes modalZoomIn {
          from { opacity: 0; transform: scale(0.92) translateY(30px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-backdrop {
          animation: backdropFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-modal {
          animation: modalZoomIn 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
    </>
  );
}
