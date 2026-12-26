"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Factory,
  HeartHandshake,
  Target,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/MotionPrimitives";
import { COMPANY_INFO, COMPANY_STATS } from "@/data/catalog";

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-brand-blue-dark text-white py-16 sm:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('/images/hero-farm.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/75 via-brand-blue-dark/45 to-brand-green-dark/25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="max-w-3xl space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider">
              Corporate Profile
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
              About {COMPANY_INFO.name}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              Driven by our motto &ldquo;{COMPANY_INFO.tagline}&rdquo;, we
              deliver scientifically formulated crop protection and plant
              nutrition products trusted by distributors and growers.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <FadeIn direction="right" className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                Building Resilient Harvests Through{" "}
                <span className="text-brand-green">Agro-Innovation</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Hyganics Agrotech Pvt Ltd is a progressive manufacturer,
                formulator, and supplier of high-performance agrochemicals and
                biological crop inputs. Our product portfolio spans Herbicides,
                Fungicides, Insecticides, Biologicals, Plant Growth Regulators,
                and Bio-Stimulants.
              </p>
              <p className="text-slate-600 leading-relaxed">
                With modern automated formulation lines, stringent laboratory
                quality checks, and an expanding distribution network, we ensure
                every bottle and pouch reaching the farmer delivers consistent,
                dependable field results.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {COMPANY_STATS.map((s) => (
                  <div
                    key={s.label}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <div className="font-display text-2xl font-extrabold text-brand-blue">
                      {s.value}
                    </div>
                    <div className="text-xs font-medium text-slate-600 mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="left" className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-card-hover border border-slate-100">
                <img
                  src="/images/bio-growth.jpg"
                  alt="Healthy crops and golden wheat"
                  className="w-full h-[440px] object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-3 gap-7">
            {[
              {
                icon: Compass,
                title: "Our Vision",
                desc: "To be a most-trusted agro-science enterprise empowering farming communities with sustainable, high-yield crop care solutions.",
                color: "text-brand-blue bg-brand-blue-light",
              },
              {
                icon: Target,
                title: "Our Mission",
                desc: "To manufacture and supply research-backed agrochemicals, biologicals, and bio-stimulants that maximize farm productivity while respecting soil health.",
                color: "text-brand-green bg-brand-green-light",
              },
              {
                icon: HeartHandshake,
                title: "Farmer Commitment",
                desc: "Every formulation is priced fairly, packaged safely, and backed by responsive agronomic guidance for dealers and growers.",
                color: "text-amber-700 bg-brand-gold-light",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="h-full p-8 rounded-2xl bg-white border border-slate-100 shadow-card space-y-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}
                  >
                    <card.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Infrastructure CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="rounded-3xl bg-brand-blue-dark text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-brand-gold text-xs font-bold uppercase tracking-wider">
                <Factory className="w-4 h-4" />
                <span>Manufacturing &amp; Quality</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Explore Our Formulation Capabilities &amp; Quality Standards
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                See how our quality control lab tests every batch
                for stability, particle size, and active ingredient purity.
              </p>
            </div>
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-green hover:bg-emerald-500 text-white font-semibold shrink-0 transition-colors"
            >
              <span>R&amp;D &amp; Quality</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
