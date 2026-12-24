"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO, PRODUCT_CATEGORIES } from "@/data/catalog";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products", hasDropdown: true },
    { href: "/quality", label: "R&D & Quality" },
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Corporate Utility Bar (agriscienceco.in style) */}
      <div className="relative z-20 bg-brand-blue-dark text-white/90 text-xs py-2 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 hover:text-brand-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-1.5 hover:text-brand-gold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-green" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <span className="text-brand-gold font-semibold">
              CIN: {COMPANY_INFO.cin}
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`relative z-10 transition-all duration-300 bg-white ${
          scrolled
            ? "shadow-soft border-b border-slate-200/80"
            : "border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-24">
            <Link href="/" className="focus:outline-none flex items-center">
              <BrandLogo variant="light" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasDropdown) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setProductsMenuOpen(true)}
                      onMouseLeave={() => setProductsMenuOpen(false)}
                    >
                      <Link
                        href={item.href}
                        className={`inline-flex items-center gap-1 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                          isActive
                            ? "text-brand-blue bg-brand-blue-light/60"
                            : "text-slate-700 hover:text-brand-blue hover:bg-slate-50"
                        }`}
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            productsMenuOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Link>

                      <AnimatePresence>
                        {productsMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.18 }}
                            className="absolute left-0 top-full pt-2 w-[320px]"
                          >
                            <div className="bg-white rounded-2xl shadow-card-hover border border-slate-100 p-2 overflow-hidden">
                              <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Crop Care Categories
                              </div>
                              {PRODUCT_CATEGORIES.map((cat) => (
                                <Link
                                  key={cat.slug}
                                  href={`/products?category=${cat.slug}`}
                                  className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-brand-green-light/70 group transition-colors"
                                >
                                  <div>
                                    <div className="text-sm font-semibold text-slate-800 group-hover:text-brand-green-dark">
                                      {cat.name}
                                    </div>
                                    <div className="text-xs text-slate-500">
                                      {cat.productCount} Formulations
                                    </div>
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-brand-green group-hover:translate-x-0.5 transition-all" />
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-brand-blue bg-brand-blue-light/60"
                        : "text-slate-700 hover:text-brand-blue hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-green text-white text-sm font-semibold shadow-sm hover:shadow-md hover:opacity-95 transition-all"
              >
                <span>Trade Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 overflow-hidden shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-800 hover:bg-brand-blue-light/60 hover:text-brand-blue transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-slate-100">
                <div className="px-4 py-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Product Categories
                </div>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-slate-50 text-slate-700 hover:bg-brand-green-light hover:text-brand-green-dark"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-blue text-white font-semibold"
                >
                  <span>Request Dealership / Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
