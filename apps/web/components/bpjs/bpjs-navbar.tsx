"use client";

import { useState, useEffect } from "react";

export function BpjsNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#templates", label: "15 Template" },
    { href: "#komponen-bpjs", label: "40+ Komponen" },
    { href: "#dokumentasi-statis", label: "Dokumentasi" },
    { href: "#tokens-bpjs", label: "Tokens" },
    { href: "#aksesibilitas-bpjs", label: "Aksesibilitas" },
    { href: "#ux-writing", label: "UX Writing" },
  ];

  return (
    <header className="sticky top-3 sm:top-4 z-50 max-w-7xl mx-auto px-4 sm:px-6">
      <nav
        className={`flex items-center justify-between px-3 sm:px-4 xl:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 transition-all duration-200 ${
          scrolled
            ? "shadow-[0_10px_35px_-5px_rgba(0,51,102,0.12)] border-slate-300/80"
            : "shadow-[0_4px_25px_0_rgba(0,51,102,0.06)]"
        }`}
        aria-label="Navigasi Utama Portal BPJS Kesehatan"
      >
        {/* Brand Logo & Title */}
        <a
          href="#"
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
          aria-label="Beranda Design System BPJS Kesehatan"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_2px_10px_rgba(0,155,77,0.18)] border border-emerald-100 group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/BPJS_Kesehatan.svg"
              alt="Logo BPJS Kesehatan"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center shrink-0">
            <img
              src="/BPJS_Kesehatan_Wordmark.png"
              alt="BPJS Kesehatan"
              className="h-4 sm:h-4.5 xl:h-5 w-auto object-contain block"
            />
            <span className="text-[9px] sm:text-[10px] xl:text-[11px] font-bold text-[#009b4d] block -mt-0.5 tracking-tight whitespace-nowrap">
              Design System & UI/UX Web
            </span>
          </div>
        </a>

        {/* Divider before nav links on desktop */}
        <div className="hidden xl:block h-4.5 w-px bg-slate-200/90 mx-1 shrink-0" aria-hidden="true" />

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-[11px] xl:text-xs 2xl:text-[13px] font-semibold text-slate-600 shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-1.5 xl:px-2 py-1 xl:py-1.5 rounded-lg hover:text-[#003366] hover:bg-slate-100/80 transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Action Area (Badges + CTA + Mobile Toggle) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* WCAG Compliance Badge (visible on 2xl screens to guarantee plenty of breathing room) */}
          <span className="hidden 2xl:inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 whitespace-nowrap shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d] animate-pulse" />
            WCAG 2.1 AA
          </span>

          {/* BPJS Studio Visual Builder CTA */}
          <a
            href="/builder"
            className="hidden md:inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white text-xs font-bold shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0"
            title="Buka BPJS Visual Studio Drag & Drop Editor Layar Penuh"
          >
            <span>BPJS Studio</span>
            <span className="text-white/80 font-normal">⚡</span>
          </a>

          {/* Primary CTA: Situs Dokumentasi Statis */}
          <a
            href="/docs/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0"
            title="Buka Situs Dokumentasi Statis PRD §5.4 di Tab Baru"
          >
            <span>Situs Docs</span>
            <span className="text-emerald-400 font-normal">↗</span>
          </a>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:text-[#003366] hover:bg-slate-100 border border-slate-200 transition shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup Menu Navigasi" : "Buka Menu Navigasi"}
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition"
              >
                <span>{link.label}</span>
                <span className="text-slate-400 text-xs">→</span>
              </a>
            ))}
            <a
              href="/builder"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-bold text-[#009b4d] bg-emerald-50 hover:bg-emerald-100 flex items-center justify-between transition"
            >
              <span>⚡ BPJS Visual Studio (Drag & Drop)</span>
              <span className="text-[#009b4d] text-xs">↗</span>
            </a>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-[#009b4d] animate-pulse" />
              WCAG 2.1 AA
            </span>
            <a
              href="/docs/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#003366] text-white text-xs font-bold"
            >
              <span>Situs Docs Statis</span>
              <span className="text-emerald-400">↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
