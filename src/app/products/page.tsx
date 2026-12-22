"use client";

import React, { Suspense, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Search,
  Sprout,
  Droplets,
} from "lucide-react";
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
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/95 via-brand-blue/80 to-brand-green-dark/70" />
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
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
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

      {/* Product Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover p-6 flex flex-col justify-between space-y-5 transition-shadow"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-green-light text-brand-green-dark">
                        {product.categoryName}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                        {product.formulation}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-xl font-extrabold text-slate-900">
                        {product.name}
                      </h2>
                      <p className="text-xs font-bold text-brand-blue mt-0.5">
                        {product.technicalName}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="space-y-2 pt-1">
                      {product.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-50 p-2.5 rounded-xl">
                        <div className="text-slate-400 font-medium flex items-center gap-1">
                          <Droplets className="w-3.5 h-3.5 text-brand-blue" />
                          <span>Dosage</span>
                        </div>
                        <div className="font-bold text-slate-800 mt-0.5">
                          {product.dosage}
                        </div>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-xl">
                        <div className="text-slate-400 font-medium flex items-center gap-1">
                          <Package className="w-3.5 h-3.5 text-brand-gold" />
                          <span>Pack Sizes</span>
                        </div>
                        <div className="font-bold text-slate-800 mt-0.5 truncate">
                          {product.packSizes.join(", ")}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="text-xs text-slate-500 truncate max-w-[60%]">
                        Crops:{" "}
                        <span className="font-semibold text-slate-700">
                          {product.targetCrops.join(", ")}
                        </span>
                      </div>
                      <Link
                        href={`/contact?product=${encodeURIComponent(
                          product.name
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-blue hover:bg-brand-green text-white text-xs font-bold transition-colors"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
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
