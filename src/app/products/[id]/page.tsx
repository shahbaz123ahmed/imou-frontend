"use client";

import { use, useState, useEffect, useRef } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HiStar, HiArrowLeft, HiCheck, HiX } from "react-icons/hi";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  
  const [product, setProduct] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(0);
  const [fadingIn, setFadingIn] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "reviews">("overview");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    phone: "", 
    company: "", 
    subject: "Product Enquiry", 
    message: "" 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/admin/products/${id}`);
        if (!res.ok) {
          notFound();
          return;
        }
        const data = await res.json();
        setProduct(data);

        // Fetch related products
        if (data.category?._id) {
          const allRes = await fetch("/api/admin/products");
          const allData = await allRes.json();
          setRelated(allData.filter((p: any) => p.category?._id === data.category._id && p._id !== data._id).slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to fetch product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          product: product.name,
        }),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setIsModalOpen(false);
          setFormData({ name: "", email: "", phone: "", company: "", subject: "Product Enquiry", message: "" });
        }, 3000);
      } else {
        const err = await res.json();
        alert(err.error || "Failed to submit enquiry. Please try again.");
      }
    } catch (error) {
      alert("Failed to submit enquiry. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!product || !product.images || product.images.length <= 1) return;
    timerRef.current = setInterval(() => {
      setFadingIn(false);
      setTimeout(() => {
        setActiveImage((prev) => (prev + 1) % product.images.length);
        setFadingIn(true);
      }, 1000);
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [product]);

  const handleThumbClick = (idx: number) => {
    setFadingIn(false);
    setTimeout(() => {
      setActiveImage(idx);
      setFadingIn(true);
    }, 800);
    startTimer();
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  if (!product) return null;

  return (
    <>
      <nav className="bg-gray-50 border-b border-gray-100 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-amber-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-500 transition-colors">Products</Link>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate">{product.name}</span>
        </div>
      </nav>

      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            <div className="space-y-4">
              <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
                {product.images && product.images.length > 0 ? (
                  <Image src={product.images[activeImage]} alt={product.name} fill className="object-contain p-6 bg-white" style={{ opacity: fadingIn ? 1 : 0, transition: "opacity 1.2s ease-in-out" }} sizes="(max-width: 1024px) 100vw, 50vw" priority />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                )}
                {product.images && product.images.length > 1 && (
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                    {product.images.map((_: any, idx: number) => (
                      <button key={idx} onClick={() => handleThumbClick(idx)} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${activeImage === idx ? "bg-amber-500 w-4" : "bg-gray-300"}`} />
                    ))}
                  </div>
                )}
              </div>

              {product.images && product.images.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {product.images.map((img: string, idx: number) => (
                    <button key={idx} onClick={() => handleThumbClick(idx)} className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all duration-200 cursor-pointer ${activeImage === idx ? "border-amber-500 shadow-md shadow-amber-100" : "border-gray-200 hover:border-amber-300"}`}>
                      <Image src={img} alt={`${product.name} view ${idx + 1}`} fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-50 px-3 py-1 rounded-full">{product.category?.name}</span>
                {product.subcategory && <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{product.subcategory?.name}</span>}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">{product.name}</h1>

              <p className="text-gray-600 text-base leading-relaxed">{product.description}</p>

              {product.keyFeatures && product.keyFeatures.length > 0 && (
                <ul className="space-y-2.5 pt-2">
                  {product.keyFeatures.map((f: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <HiCheck className="w-3.5 h-3.5 text-green-600" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-2 flex justify-start">
                <button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-md shadow-amber-200 cursor-pointer text-xs tracking-wide uppercase">
                  Product ENQUIRY
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Related <span className="text-amber-500">Products</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link key={rel._id} href={`/products/${rel._id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden">
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    {rel.images && rel.images.length > 0 ? (
                      <Image src={rel.images[0]} alt={rel.name} fill className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 640px) 100vw, 33vw" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                    )}
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-amber-500 font-semibold uppercase tracking-wider">{rel.category?.name}</span>
                    <h3 className="font-bold text-gray-900 mt-1 mb-1 group-hover:text-amber-500 transition-colors text-sm truncate">{rel.name}</h3>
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

      <section className="py-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-amber-500 transition-colors">
            <HiArrowLeft className="w-4 h-4" />
            Back to All Products
          </Link>
        </div>
      </section>

      {/* Modal logic ... */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-backdrop cursor-pointer" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-[#fcf9f5] rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100/50 z-10 animate-modal">
            <div className="bg-[#1e293b] px-6 py-7 text-white relative">
              <button onClick={() => setIsModalOpen(false)} className="absolute top-5 right-5 text-white/80 hover:text-white transition-colors cursor-pointer"><HiX className="w-6 h-6" /></button>
              <h2 className="text-2xl font-extrabold tracking-widest text-[#f8fafc]">BUY NOW</h2>
              <p className="text-xs text-amber-400 font-semibold mt-1 uppercase tracking-wide">Product Inquiry Form</p>
            </div>
            {!isSubmitted ? (
              <form onSubmit={handleModalSubmit} className="p-6 space-y-4">
                <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white" /></div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Email *</label><input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white" /></div>
                  <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Phone</label><input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white" /></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Company</label><input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="Company Name" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white" /></div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Subject *</label>
                    <select required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white">
                      <option value="Product Enquiry">Product Enquiry</option>
                      <option value="Request for Quote">Request for Quote</option>
                      <option value="Bulk Purchase">Bulk Purchase</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Pricing Request">Pricing Request</option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>
                </div>
                
                <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Product</label><input type="text" disabled value={product.name} className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-100 text-sm text-gray-500 cursor-not-allowed font-medium" /></div>
                
                <div><label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1.5">Message *</label><textarea rows={3} required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm transition-all text-gray-800 bg-white resize-none" /></div>
                <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-300 text-white font-bold rounded-2xl transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-amber-200 cursor-pointer text-sm tracking-wide uppercase mt-2 flex items-center justify-center gap-2">{isSubmitting ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Send"}</button>
              </form>
            ) : (
              <div className="p-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-2 border border-green-100 shadow-sm shadow-green-50"><HiCheck className="w-8 h-8 animate-bounce" /></div>
                <h3 className="text-xl font-bold text-gray-900">Inquiry Sent!</h3>
                <p className="text-sm text-gray-500 max-w-xs leading-relaxed">Thank you for your interest. We will review your inquiry and get in touch with you shortly.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes backdropFadeIn { from { opacity: 0; backdrop-filter: blur(0px); } to { opacity: 1; backdrop-filter: blur(6px); } }
        @keyframes modalZoomIn { from { opacity: 0; transform: scale(0.92) translateY(30px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .animate-backdrop { animation: backdropFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-modal { animation: modalZoomIn 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      `}</style>
    </>
  );
}
