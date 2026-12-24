import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Hyganics Agrotech Pvt Ltd | Prosperous Agriculture and Farmers",
    template: "%s | Hyganics Agrotech Pvt Ltd",
  },
  icons: {
    icon: "/images/logo.png",
  },
  description:
    "Leading manufacturer and supplier of Herbicides, Fungicides, Insecticides, Biologicals, Plant Growth Regulators, and Bio-Stimulants for sustainable crop protection and higher yields.",
  keywords: [
    "Hyganics Agrotech",
    "Agrochemicals India",
    "Herbicides",
    "Fungicides",
    "Insecticides",
    "Biologicals",
    "Plant Growth Regulators",
    "Bio-Stimulants",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="font-sans min-h-screen flex flex-col bg-white text-slate-800">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
