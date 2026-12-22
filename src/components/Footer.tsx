import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight, Sprout } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO, PRODUCT_CATEGORIES } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white relative overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-green/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Hyganics Agrotech Pvt Ltd is committed to empowering farmers with
              science-backed crop protection, biologicals, plant growth
              regulators, and bio-stimulants for higher yields and sustainable
              agriculture.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-brand-gold">
              <Sprout className="w-4 h-4 text-brand-green" />
              <span>Prosperous Agriculture and Farmers</span>
            </div>
            <div className="text-xs text-slate-300 font-semibold">
              CIN: <span className="text-white">{COMPANY_INFO.cin}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-gold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "All Products", href: "/products" },
                { label: "R&D & Quality", href: "/quality" },
                { label: "Contact & Inquiry", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white hover:translate-x-1 inline-flex items-center gap-1 transition-all"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-gold">
              Product Portfolio
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="hover:text-brand-green inline-flex items-center gap-1.5 transition-colors"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-gold">
              Get In Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-1" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-green shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name} (CIN:{" "}
            {COMPANY_INFO.cin}). All rights reserved.
          </p>
          <p>{COMPANY_INFO.website}</p>
        </div>
      </div>
    </footer>
  );
}
