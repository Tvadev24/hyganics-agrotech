"use client";

import React, { Suspense, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, Sprout } from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  CategorySlug,
} from "@/data/catalog";

function ProductsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || "all";

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    setActiveCategory(cat);
  }, [searchParams]);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    if (slug === "all") {
      router.push("/products", { scroll: false });
    } else {
      router.push(`/products?category=${slug}`, { scroll: false });
    }
  };

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.slug === (activeCategory as CategorySlug)
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat =
        activeCategory === "all" || p.categorySlug === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat;
      return (
        matchesCat &&
        (p.name.toLowerCase().includes(q) ||
          p.technicalName.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.targetPestsOrUses.toLowerCase().includes(q) ||
          p.targetCrops.some((c) => c.toLowerCase().includes(q)))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <section className="bg-brand-blue-dark text-white py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 transition-all duration-500"
          style={{
            backgroundImage: `url('${
              activeCategoryMeta
                ? activeCategoryMeta.image
                : "/images/crop-protection.jpg"
            }')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/75 via-brand-blue-dark/45 to-brand-green-dark/25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider">
              <Sprout className="w-4 h-4 text-brand-green" />
              <span>Crop Protection &amp; Nutrition</span>
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
              {activeCategoryMeta
                ? activeCategoryMeta.name
                : "Complete Product Catalog"}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : "Explore our comprehensive range of Herbicides, Fungicides, Insecticides, Biologicals, Plant Growth Regulators, and Bio-Stimulants."}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-20 sm:top-24 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === "all"
                    ? "bg-brand-blue text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat.slug
                      ? "bg-brand-green text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand, technical, or crop..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-brand-blue focus:outline-none text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog-Sheet Style Horizontal Product Cards */}
      <section className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <p className="font-display text-xl font-bold text-slate-800">
              No matching formulations found
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try clearing your search or selecting another product category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange("all");
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-brand-blue text-white text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => {
                const serial = String(idx + 1).padStart(2, "0");
                return (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover overflow-hidden transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Left Side: Product Pack Image */}
                      <div className="md:w-64 lg:w-72 shrink-0 bg-gradient-to-br from-[#EAF6EE] via-[#F5FBF7] to-white p-6 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-slate-100">
                        <span className="self-start mb-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-blue-light text-brand-blue">
                          {product.categoryName}
                        </span>
                        <div className="h-48 sm:h-56 w-full flex items-center justify-center">
                          <img
                            src={product.packImage}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain mix-blend-multiply"
                          />
                        </div>
                      </div>

                      {/* Right Side: Spec Sheet Layout */}
                      <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between space-y-4">
                        <div className="space-y-0">
                          {/* Top Title Bar + Number Badge */}
                          <div className="flex items-stretch justify-between bg-gradient-to-r from-[#A3D93B] via-[#67BD45] to-brand-green rounded-t-lg overflow-hidden">
                            <div className="px-4 py-2.5 flex items-center">
                              <h2 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-brand-blue-dark">
                                {product.name}
                              </h2>
                            </div>
                            <div className="bg-brand-green-dark text-white px-4 sm:px-5 flex items-center justify-center font-display text-lg font-extrabold rounded-bl-2xl">
                              {serial}
                            </div>
                          </div>

                          {/* Technical Name Sub-bar */}
                          <div className="bg-brand-blue-dark text-white px-4 py-2 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs sm:text-sm font-bold uppercase tracking-wide">
                              {product.technicalName}
                            </span>
                            <span className="text-[11px] font-semibold bg-white/15 px-2 py-0.5 rounded text-brand-gold">
                              {product.formulation}
                            </span>
                          </div>

                          {/* Structured 3-Row Spec Table */}
                          <div className="border border-brand-green/40 border-t-0 divide-y divide-brand-green/30 text-xs sm:text-sm">
                            <div className="grid grid-cols-12">
                              <div className="col-span-4 sm:col-span-3 p-3 font-bold uppercase text-slate-900 bg-slate-50/70 border-r border-brand-green/30 flex items-start justify-between">
                                <span>Target Pest / Use</span>
                                <span className="hidden sm:inline">:</span>
                              </div>
                              <div className="col-span-8 sm:col-span-9 p-3 text-slate-700 leading-relaxed space-y-1">
                                <p>{product.targetPestsOrUses}</p>
                                <p className="text-xs text-slate-500">
                                  <span className="font-semibold text-brand-blue">
                                    Crops:
                                  </span>{" "}
                                  {product.targetCrops.join(", ")}
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-12">
                              <div className="col-span-4 sm:col-span-3 p-3 font-bold uppercase text-slate-900 bg-slate-50/70 border-r border-brand-green/30 flex items-center justify-between">
                                <span>Dose</span>
                                <span className="hidden sm:inline">:</span>
                              </div>
                              <div className="col-span-8 sm:col-span-9 p-3 font-semibold text-slate-800">
                                {product.dosage}
                              </div>
                            </div>

                            <div className="grid grid-cols-12">
                              <div className="col-span-4 sm:col-span-3 p-3 font-bold uppercase text-slate-900 bg-slate-50/70 border-r border-brand-green/30 flex items-center justify-between">
                                <span>Packing</span>
                                <span className="hidden sm:inline">:</span>
                              </div>
                              <div className="col-span-8 sm:col-span-9 p-3 font-semibold text-slate-800">
                                {product.packSizes.join("  |  ")}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Bottom Action */}
                        <div className="flex items-center justify-end">
                          <Link
                            href={`/contact?product=${encodeURIComponent(
                              product.name
                            )}`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-blue hover:bg-brand-green text-white text-xs sm:text-sm font-bold transition-colors"
                          >
                            <span>Request Quote / Dealership</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-slate-500">
          Loading product catalog...
        </div>
      }
    >
      <ProductsCatalogContent />
    </Suspense>
  );
}
