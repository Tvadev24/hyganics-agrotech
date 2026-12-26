"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  Layers,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";

export default function QualityPage() {
  const formulations = [
    {
      code: "SC",
      name: "Suspension Concentrates",
      image: "/images/mfg-sc.jpg",
      desc: "Fine-milled water-based suspensions offering superior rainfastness and zero solvent phytotoxicity.",
    },
    {
      code: "EC",
      name: "Emulsifiable Concentrates",
      image: "/images/mfg-ec.jpg",
      desc: "Crystal-clear emulsifiable formulations engineered for rapid dispersion in hard and soft water.",
    },
    {
      code: "SL",
      name: "Soluble Liquids",
      image: "/images/crop-protection.jpg",
      desc: "Homogeneous water-soluble concentrates for effortless tank mixing and uniform spray coverage.",
    },
    {
      code: "WDG / SG",
      name: "Water Dispersible & Soluble Granules",
      image: "/images/mfg-wdg.jpg",
      desc: "Dust-free, free-flowing granules with instant disintegration and zero nozzle clogging.",
    },
    {
      code: "WP",
      name: "Wettable Powders",
      image: "/images/mfg-wp.jpg",
      desc: "Micronized powder formulations with high suspensibility for foliar and seed-treatment applications.",
    },
    {
      code: "BIO",
      name: "Biologicals & Liquid Bio-Stimulants",
      image: "/images/cat-biologicals.jpg",
      desc: "High-CFU microbial cultures and cold-extracted marine & humic concentrates with extended shelf stability.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-blue-dark text-white py-16 sm:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('/images/about-lab.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/75 via-brand-blue-dark/45 to-brand-green-dark/25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider">
              R&amp;D &amp; Quality Assurance
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
              Precision Formulations. Zero Compromise.
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Every Hyganics Agrotech product undergoes rigorous multi-stage
              analytical testing from raw technical material inspection to
              finished-pack stability verification.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Lab Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <FadeIn direction="right" className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-card-hover border border-slate-100">
                <img
                  src="/images/about-lab.jpg"
                  alt="Analytical and Quality Control Laboratory"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </FadeIn>

            <FadeIn direction="left" className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-green-light text-brand-green-dark text-xs font-bold uppercase">
                <Microscope className="w-4 h-4" />
                <span>3-Stage Quality Protocol</span>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-slate-900">
                Certified Purity in Every Batch
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "1. Raw Material & Technical Assay",
                    desc: "Active ingredients and adjuvants are verified for purity and moisture before entering production.",
                  },
                  {
                    title: "2. In-Process Physical & Chemical Checks",
                    desc: "Continuous monitoring of pH, viscosity, particle size distribution, and emulsion stability.",
                  },
                  {
                    title: "3. Accelerated Shelf-Life & Packaging Integrity",
                    desc: "Finished packs undergo leak testing, weight verification, and accelerated thermal stability trials.",
                  },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <div className="font-display font-bold text-slate-900 text-sm">
                        {step.title}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">
                        {step.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Formulation Capabilities */}
      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-blue-light text-brand-blue text-xs font-bold uppercase">
              <Layers className="w-3.5 h-3.5" />
              <span>Formulation Technologies</span>
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900">
              Our Manufacturing Capabilities
            </h2>
          </FadeIn>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {formulations.map((item) => (
              <StaggerItem key={item.code}>
                <div className="h-full rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-card-hover overflow-hidden flex flex-col transition-shadow group">
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-blue text-white font-display font-bold text-xs shadow-sm">
                      <FlaskConical className="w-3.5 h-3.5 text-brand-gold" />
                      <span>{item.code}</span>
                    </div>
                  </div>
                  <div className="p-6 space-y-2.5 flex-1">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-blue hover:bg-brand-green text-white font-semibold transition-colors"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Request COA / Technical Dossier</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
