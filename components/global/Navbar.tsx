"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { COLORS } from "@/lib/theme";
import { useWindowEvent } from "@/lib/useWindowEvent";

const NAV_LINKS = [
  { href: "#program", label: "Program" },
  { href: "#kenapa", label: "Kenapa Kami" },
  { href: "#daftar", label: "Gabung" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useWindowEvent("scroll", () => setScrolled(window.scrollY > 40));

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <BrandLogo
          className="font-black tracking-tight"
          color={scrolled ? COLORS.secondary : "#fff"}
          fontSize="1.2rem"
        />

        {/* Desktop nav */}
        <div
          className={`hidden md:flex items-center gap-8 text-sm font-semibold ${
            scrolled ? "text-foreground" : "text-white/90"
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:opacity-70 transition-opacity"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#daftar"
            className="px-5 py-2 rounded-full text-white font-bold hover:opacity-90 transition-opacity"
            style={{ backgroundColor: COLORS.primary }}
          >
            {"</>"}  Join Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#daftar"
            onClick={() => setMenuOpen(false)}
            className="text-center text-white py-2 rounded-full font-semibold"
            style={{ backgroundColor: COLORS.primary }}
          >
            Gabung Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}