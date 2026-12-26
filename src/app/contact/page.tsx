"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileBadge2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FadeIn } from "@/components/MotionPrimitives";
import { COMPANY_INFO, PRODUCT_CATEGORIES } from "@/data/catalog";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const prefilledProduct = searchParams.get("product") || "";

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    category: prefilledProduct ? "Product Inquiry" : "Dealership / Distribution",
    message: prefilledProduct
      ? `I would like pricing, pack sizes, and availability details for ${prefilledProduct}.`
      : "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-brand-blue-dark text-white py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('/images/contact-support.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark/75 via-brand-blue-dark/45 to-brand-green-dark/25" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn className="max-w-2xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-brand-gold text-xs font-bold uppercase tracking-wider">
              Trade &amp; Support Desk
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold">
              Contact Hyganics Agrotech
            </h1>
            <p className="text-slate-200 text-base">
              Connect with us for regional distributorship, bulk agrochemical
              orders, or agronomic product guidance.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Contact Info Cards */}
          <FadeIn direction="right" className="lg:col-span-5 space-y-5">
            <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-card space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Corporate &amp; Registered Details
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      Registered Address
                    </div>
                    <div className="text-slate-600 mt-0.5">
                      {COMPANY_INFO.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light flex items-center justify-center shrink-0">
                    <FileBadge2 className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">CIN Number</div>
                    <div className="text-slate-700 font-semibold mt-0.5">
                      {COMPANY_INFO.cin}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold-light flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-amber-700" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      Phone / Helpline
                    </div>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                      className="text-brand-blue font-semibold hover:underline mt-0.5 block"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Email</div>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-slate-600 hover:text-brand-blue mt-0.5 block"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-green-light flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Website</div>
                    <div className="text-slate-600 mt-0.5">
                      {COMPANY_INFO.website}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-brand-blue to-brand-green p-7 rounded-2xl text-white space-y-2 shadow-card">
              <h3 className="font-display text-lg font-bold">
                Product Divisions
              </h3>
              <p className="text-xs text-white/85 leading-relaxed">
                Available for retail packs, institutional tenders, and B2B bulk
                formulations:
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {PRODUCT_CATEGORIES.map((c) => (
                  <span
                    key={c.slug}
                    className="px-2.5 py-1 rounded-lg bg-white/15 text-xs font-semibold"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Inquiry Form */}
          <FadeIn direction="left" className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-10 rounded-2xl border border-slate-200/80 shadow-card">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-green-light text-brand-green flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-slate-900">
                    Inquiry Received Successfully!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Thank you,{" "}
                    <span className="font-semibold text-slate-800">
                      {formData.name || "Partner"}
                    </span>
                    . Our regional sales &amp; trade team will contact you
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        company: "",
                        phone: "",
                        email: "",
                        category: "Dealership / Distribution",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-brand-blue text-white text-sm font-semibold"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-slate-900">
                      Send a Business Inquiry
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Fill in your details below and our trade desk will respond
                      within 24 business hours.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Rajesh Patel"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Firm / Shop Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="e.g. Kisan Agro Kendra"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Inquiry Type
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm bg-white"
                    >
                      <option>Dealership / Distribution</option>
                      <option>Product Inquiry</option>
                      <option>Bulk / B2B Formulation</option>
                      <option>Export Inquiry</option>
                      <option>Technical / Agronomist Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Message / Product Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Mention your district/state, products of interest, or estimated requirement..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:outline-none text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-green hover:opacity-95 text-white font-bold shadow-md transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-slate-500">
          Loading contact desk...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
