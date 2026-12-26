"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Globe2,
  Leaf,
  Microscope,
  ShieldCheck,
  Sprout,
  TrendingUp,
  Truck,
} from "lucide-react";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  COMPANY_STATS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
} from "@/data/catalog";

const HERO_SLIDES = [
  {
    image: "/images/hero-farm.jpg",
    label: "Lush Crop & Golden Wheat Fields",
  },
  {
    image: "/images/cat-herbicides.jpg",
    label: "Clean Weed-Free Crop Protection",
  },
  {
    image: "/images/cat-pgr.jpg",
    label: "Uniform Flowering & Orchard Vitality",
  },
  {
    image: "/images/bio-growth.jpg",
    label: "High-Yield Harvest & Bio-Nutrition",
  },
  {
    image: "/images/contact-support.jpg",
    label: "Partnering with Farmers On-Field",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = [
    PRODUCTS.find((p) => p.id === "checks")!,
    PRODUCTS.find((p) => p.id === "cropcore")!,
    PRODUCTS.find((p) => p.id === "profogen")!,
    PRODUCTS.find((p) => p.id === "solvana-rrhiza")!,
    PRODUCTS.find((p) => p.id === "kernova")!,
    PRODUCTS.find((p) => p.id === "humivora")!,
  ];

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-hero flex items-center bg-brand-blue-dark text-white overflow-hidden">
        {/* Animated Background Slider + Brand Gradient Overlay */}
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[activeSlide].image}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${HERO_SLIDES[activeSlide].image}')`,
            }}
          />
        </AnimatePresence>
        {/* Lighter brand tint so the field photo stays visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/80 via-brand-blue-dark/50 to-brand-green-dark/20 z-[1]" />
        {/* Soft vertical shade only where text sits, for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-dark/35 via-transparent to-brand-blue-dark/40 z-[1]" />

        {/* Subtle animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 right-1/4 w-96 h-96 rounded-full bg-brand-green/30 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.16, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-brand-gold/25 blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 lg:space-y-[2.2vh] xl:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-brand-gold"
              >
                <Sprout className="w-4 h-4 text-brand-green" />
                <span>Prosperous Agriculture and Farmers</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-[clamp(2.25rem,6.2vh,3.75rem)] font-extrabold leading-[1.1] tracking-tight [text-shadow:0_2px_14px_rgba(3,19,46,0.55)]"
              >
                Science-Driven{" "}
                <span className="text-brand-gold">Crop Protection</span> &amp;{" "}
                <span className="text-emerald-400">Bio-Nutrition</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-100 text-base lg:text-[clamp(0.95rem,2.1vh,1.125rem)] max-w-2xl leading-relaxed [text-shadow:0_1px_10px_rgba(3,19,46,0.5)]"
              >
                Hyganics Agrotech Pvt Ltd manufactures high-efficacy Herbicides,
                Fungicides, Insecticides, Biologicals, Plant Growth Regulators,
                and Bio-Stimulants engineered for resilient crops and maximum
                farm profitability.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
              >
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 lg:py-3.5 rounded-xl bg-gradient-to-r from-brand-green to-emerald-600 hover:from-emerald-500 hover:to-brand-green text-white font-semibold shadow-lg shadow-brand-green/25 transition-all"
                >
                  <span>Explore Product Range</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 lg:py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold transition-all"
                >
                  <span>Become a Distributor</span>
                </Link>
              </motion.div>

              {/* Slider Indicator Dots */}
              <div className="flex items-center gap-2.5 pt-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.label}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeSlide === idx
                        ? "w-8 bg-brand-gold"
                        : "w-2.5 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
                <span className="ml-2 text-xs font-medium text-white/70 hidden sm:inline">
                  {HERO_SLIDES[activeSlide].label}
                </span>
              </div>
            </div>

            {/* Right Hero Floating Trust Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-3 xl:gap-4"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: "Quality Assured",
                  desc: "Strict batch-tested formulations",
                  color: "text-brand-gold",
                },
                {
                  icon: Microscope,
                  title: "Modern R&D Lab",
                  desc: "Precision stability & bio-efficacy",
                  color: "text-emerald-400",
                },
                {
                  icon: Leaf,
                  title: "Eco-Conscious",
                  desc: "Biologicals & residue-safe options",
                  color: "text-emerald-400",
                },
                {
                  icon: Globe2,
                  title: "Pan-India & Export",
                  desc: "Reliable bulk & retail supply chain",
                  color: "text-brand-gold",
                },
              ].map((card, idx) => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className={`p-4 xl:p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-2 xl:space-y-2.5 ${
                    idx % 2 === 1 ? "mt-4 xl:mt-6" : ""
                  }`}
                >
                  <card.icon className={`w-7 h-7 xl:w-8 xl:h-8 ${card.color}`} />
                  <h3 className="font-display font-bold text-sm xl:text-base text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="relative z-20 -mt-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="bg-white rounded-2xl shadow-card-hover border border-slate-100 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="text-center lg:text-left lg:border-r last:border-r-0 border-slate-100 lg:pr-6"
              >
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-brand-blue">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* 6 CORE PRODUCT CATEGORIES */}
      <section className="py-20 sm:py-24 bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-brand-green-light text-brand-green-dark text-xs font-bold uppercase tracking-wider">
              Our Product Portfolio
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              Complete Crop Care{" "}
              <span className="text-brand-blue">Solutions</span>
            </h2>
            <p className="text-slate-600 text-base">
              Six specialized agricultural divisions designed to protect crops
              at every growth stage—from seed treatment to harvest.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCT_CATEGORIES.map((category, index) => (
              <StaggerItem key={category.slug}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group block h-full"
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="h-full bg-white rounded-2xl border border-slate-100 shadow-card group-hover:shadow-card-hover overflow-hidden flex flex-col transition-shadow"
                  >
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${category.badgeBg}`}
                        >
                          0{index + 1} • {category.productCount} Products
                        </span>
                      </div>
                      <h3 className="absolute bottom-4 left-4 right-4 font-display text-2xl font-bold text-white">
                        {category.name}
                      </h3>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {category.shortDesc}
                      </p>
                      <div className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue group-hover:text-brand-green transition-colors">
                        <span>View Formulations</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ABOUT & R&D SECTION */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <FadeIn direction="right" className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-card-hover border-4 border-white">
                <img
                  src="/images/about-lab.jpg"
                  alt="Hyganics Agrotech R&D Laboratory"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0">
                    <FlaskConical className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-slate-900 text-sm">
                      In-House Quality Control &amp; Formulation Lab
                    </div>
                    <div className="text-xs text-slate-500">
                      Every batch tested for purity, suspension stability &amp;
                      field efficacy
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-blue-light text-brand-blue text-xs font-bold uppercase tracking-wider">
                About Hyganics Agrotech
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                Empowering Farmers with{" "}
                <span className="text-brand-green">Trusted Agro-Science</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                At Hyganics Agrotech Pvt Ltd, we bridge cutting-edge chemical
                and biological research with practical on-farm needs. Our
                advanced manufacturing unit produces stable, high-performance
                formulations tailored for diverse Indian soil and climatic
                conditions.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  "EC, SC, SL, WP, SG & WDG Formulations",
                  "Residue-Free Biologicals & Bio-Stimulants",
                  "Multi-Stage Quality Assurance Testing",
                  "Dedicated Agronomist & Dealer Support",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-dark text-white font-semibold transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FEATURED FORMULATIONS */}
      <section className="relative z-10 py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeIn className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-gold-light text-amber-800 text-xs font-bold uppercase tracking-wider">
                Farmer Favorites
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                Featured{" "}
                <span className="text-brand-blue">Flagship Products</span>
              </h2>
            </FadeIn>
            <FadeIn>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:text-brand-green transition-colors"
              >
                <span>View All {PRODUCTS.length} Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeIn>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="h-full p-6 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover hover:border-brand-blue/30 transition-all flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-green-light text-brand-green-dark">
                        {product.categoryName}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        {product.dosage}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {product.name}
                      </h3>
                      <p className="text-xs font-semibold text-brand-blue mt-0.5">
                        {product.technicalName}
                      </p>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      Crops:{" "}
                      <span className="font-semibold text-slate-700">
                        {product.targetCrops.slice(0, 2).join(", ")}
                      </span>
                    </div>
                    <Link
                      href={`/contact?product=${encodeURIComponent(
                        product.name
                      )}`}
                      className="text-xs font-bold text-brand-blue hover:text-brand-green inline-flex items-center gap-1"
                    >
                      <span>Inquire</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* FIXED PARALLAX HARVEST SHOWCASE */}
      <section
        className="relative h-[380px] sm:h-[460px] bg-cover bg-center md:bg-fixed flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('/images/parallax-harvest.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-dark/40 via-brand-blue-dark/25 to-brand-blue-dark/55" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-blue-dark/60 backdrop-blur-md border border-white/25 text-xs font-bold uppercase tracking-wider text-brand-gold">
            <Sprout className="w-4 h-4 text-brand-green" />
            <span>Healthy Soil • Stronger Harvests</span>
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold drop-shadow-md">
            Growing Prosperity Across Every Acre
          </h2>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="relative z-10 py-20 bg-brand-blue-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider">
              The Hyganics Advantage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Why Distributors &amp; Farmers Trust Us
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Microscope,
                title: "Proven Bio-Efficacy",
                desc: "Field-validated formulations delivering consistent pest, weed, and disease control.",
              },
              {
                icon: TrendingUp,
                title: "Higher Crop ROI",
                desc: "Optimized dosages and yield-boosting bio-stimulants maximize farmer profitability.",
              },
              {
                icon: ShieldCheck,
                title: "Leak-Proof Packaging",
                desc: "Tamper-evident, UV-stabilized bottles and laminated pouches in all retail sizes.",
              },
              {
                icon: Truck,
                title: "Timely Dispatch",
                desc: "Well-stocked regional warehouses ensuring rapid delivery during peak kharif & rabi seasons.",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <div className="h-full p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-green/20 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <h3 className="font-display text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* DEALERSHIP CTA BANNER */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-brand-blue via-brand-blue-dark to-brand-green-dark p-8 sm:p-12 lg:p-14 text-white shadow-card-hover">
              {/* Seamlessly blended 3D illustration on right (fixed) */}
              <div
                className="hidden lg:block absolute right-0 top-0 bottom-0 w-[56%] pointer-events-none select-none"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 85% 90% at 62% 50%, black 42%, transparent 92%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 85% 90% at 62% 50%, black 42%, transparent 92%)",
                }}
              >
                <img
                  src="/images/cta-3d.jpg"
                  alt="3D Agrochemical Supply & Dealership Network"
                  className="w-full h-full object-cover object-center opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/80 via-transparent to-brand-green-dark/25" />
              </div>

              <div className="max-w-xl space-y-5 relative z-10">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Partner with Hyganics Agrotech for Dealership &amp; Bulk
                  Supply
                </h2>
                <p className="text-slate-200 text-base">
                  Looking for a reliable agrochemical manufacturing partner or
                  regional distributorship? Connect with our trade desk today.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-gold hover:bg-amber-400 text-slate-900 font-bold transition-colors"
                  >
                    <span>Send Trade Inquiry</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold transition-colors"
                  >
                    <span>Download / Browse Catalog</span>
                  </Link>
                </div>
              </div>

              {/* Mobile blended view */}
              <div
                className="lg:hidden mt-6 -mx-4 -mb-4 h-52 relative pointer-events-none select-none"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 85% 85% at 50% 50%, black 45%, transparent 95%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 85% 85% at 50% 50%, black 45%, transparent 95%)",
                }}
              >
                <img
                  src="/images/cta-3d.jpg"
                  alt="3D Agrochemical Supply & Dealership Network"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
