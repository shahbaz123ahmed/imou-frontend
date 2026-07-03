"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ProductsContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const categoryParam = searchParams?.get("category");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch("/api/admin/products"),
          fetch("/api/admin/categories")
        ]);
        const prodData = await prodRes.json();
        const catData = await catRes.json();
        
        setProducts(prodData);
        setCategories(["All", ...catData.map((c: any) => c.name)]);
      } catch (error) {
        console.error("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (!loading && categoryParam) {
      const matched = categories.find((c) => c.toLowerCase() === categoryParam.toLowerCase());
      if (matched) {
        setActiveCategory(matched);
      }
    } else if (!loading) {
      setActiveCategory("All");
    }
  }, [categoryParam, categories, loading]);

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category?.name === activeCategory);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  return (
    <>
      {/* Page Header */}
      <section className="relative w-full h-72 sm:h-96 md:h-[28rem] overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1600&q=80" alt="Our Products" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/70 sm:bg-gradient-to-b sm:from-black/50 sm:via-black/40 sm:to-black/60" />
        <div className="absolute inset-0 flex flex-col justify-end sm:justify-center px-5 sm:px-16 md:px-24 pb-5 sm:pb-0 sm:pt-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold rounded-full mb-5 tracking-widest uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            IMOU PRODUCTS
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-0 sm:mb-4 drop-shadow-lg">
            Cutting-Edge <br />
            <span className="text-amber-400">Surveillance Technology</span>
          </h1>
          <p className="hidden sm:block text-white/85 max-w-xl text-xs sm:text-base drop-shadow mt-2 leading-relaxed">
            Discover our complete range of smart security cameras, sensors, and accessories designed to keep you safe and connected.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="sticky top-16 z-30 bg-white border-b border-gray-100 overflow-hidden">
        <div className="flex items-center justify-center gap-1 py-3 px-4 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeCategory === cat ? "bg-amber-500 text-white shadow-sm" : "text-gray-500 hover:bg-amber-50 hover:text-gray-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-10 sm:py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500 mb-6">
            Showing {filtered.length} product{filtered.length !== 1 && "s"} {activeCategory !== "All" && ` in ${activeCategory}`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <Link key={product._id} href={`/products/${product._id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden block">
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                  {product.images && product.images.length > 0 ? (
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-500 ease-out group-hover:scale-110" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">No Image</div>
                  )}
                </div>
                <div className="p-5">
                  <span className="text-xs text-amber-500 font-medium uppercase tracking-wider">{product.category?.name}</span>
                  <h3 className="font-semibold text-gray-900 mt-1 mb-2 group-hover:text-amber-500 transition-colors truncate">{product.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-end">
                    <span className="text-xs font-semibold text-amber-500 group-hover:translate-x-1 transition-transform duration-200">View Details →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <ProductsContent />
    </Suspense>
  );
}
