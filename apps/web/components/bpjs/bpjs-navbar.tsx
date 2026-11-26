"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface NavLinkItem {
  id?: string;
  href?: string;
  target?: string;
  label: string;
  isAction?: boolean;
  tooltip?: string;
  onClick?: () => void;
}

export function BpjsNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const guidesRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const localeMatch = pathname?.match(/^\/(en|id)(?:\/|$)/);
  const mobPersonaHref = localeMatch ? `/${localeMatch[1]}/mobpersona` : "/mobpersona";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close guides dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (guidesRef.current && !guidesRef.current.contains(e.target as Node)) {
        setGuidesOpen(false);
      }
    };
    if (guidesOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [guidesOpen]);

  const openFrameworkModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-bpjs-framework-modal"));
    }
  };

  const openTemplatesModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-bpjs-templates-modal"));
    }
  };

  const openAccessibilityModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-bpjs-accessibility-modal"));
    }
  };

  const openComponentsModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-bpjs-components-modal"));
    }
  };

  const openTokensModal = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-bpjs-tokens-modal"));
    }
  };

  // Primary interactive deliverables that trigger in-UI modals
  const primaryNavItems: NavLinkItem[] = [
    {
      id: "framework-agnostic",
      label: "Framework",
      isAction: true,
      tooltip: "Buka Pustaka 5 Stack Framework-Agnostic",
      onClick: openFrameworkModal,
    },
    {
      id: "templates",
      label: "15 Template",
      isAction: true,
      tooltip: "Buka Galeri 15 Skeleton Template Resmi BPJS",
      onClick: openTemplatesModal,
    },
    {
      id: "komponen",
      label: "40+ Komponen",
      isAction: true,
      tooltip: "Buka Pustaka 40+ Komponen BEM BPJS",
      onClick: openComponentsModal,
    },
    {
      id: "tokens",
      label: "Tokens",
      isAction: true,
      tooltip: "Buka Penjelajah W3C Design Tokens DTCG",
      onClick: openTokensModal,
    },
    {
      id: "aksesibilitas",
      label: "Aksesibilitas",
      isAction: true,
      tooltip: "Buka Audit Kepatuhan Aksesibilitas WCAG 2.1 AA",
      onClick: openAccessibilityModal,
    },
    {
      id: "mobpersona",
      label: "MobPersona",
      href: mobPersonaHref,
      target: "_blank",
      tooltip: "Buka Modul MobPersona & Simulator MJKN Personalisasi di Tab Baru",
    },
  ];

  return (
    <header className="sticky top-2.5 sm:top-4 z-50 w-full max-w-7xl mx-auto px-3 sm:px-6">
      <nav
        className={`w-full flex items-center justify-between px-3 sm:px-4 xl:px-5 py-2 sm:py-2.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 transition-all duration-200 ${
          scrolled
            ? "shadow-[0_10px_35px_-5px_rgba(0,51,102,0.12)] border-slate-300/80"
            : "shadow-[0_4px_25px_0_rgba(0,51,102,0.06)]"
        }`}
        aria-label="Navigasi Utama Portal BPJS Kesehatan"
      >
        {/* Brand Logo & Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2 sm:gap-2.5 group shrink-0 min-w-0"
          aria-label="Beranda Design System BPJS Kesehatan"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 xl:w-10 xl:h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_2px_10px_rgba(0,155,77,0.18)] border border-emerald-100 group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/BPJS_Kesehatan.svg"
              alt="Logo BPJS Kesehatan"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <img
              src="/BPJS_Kesehatan_Wordmark.png"
              alt="BPJS Kesehatan"
              className="h-3.5 sm:h-4.5 xl:h-5 w-auto object-contain block"
            />
            <span className="text-[9px] sm:text-[10px] xl:text-[11px] font-bold text-[#009b4d] block -mt-0.5 tracking-tight whitespace-nowrap">
              Design System & UI/UX Web
            </span>
          </div>
        </a>

        {/* Clean Desktop Navigation Menu */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs xl:text-[13px] font-semibold text-slate-600">
          {primaryNavItems.map((link) => (
            link.href ? (
              <a
                key={link.id || link.label}
                href={link.href}
                target={link.target || "_blank"}
                rel="noopener noreferrer"
                title={link.tooltip}
                className="px-2.5 xl:px-3 py-1.5 rounded-xl text-slate-600 hover:text-[#003366] hover:bg-slate-100/90 transition-all whitespace-nowrap cursor-pointer font-semibold inline-flex items-center gap-1"
              >
                <span>{link.label}</span>
                <span className="text-emerald-500 text-[10px]">↗</span>
              </a>
            ) : (
              <button
                key={link.id || link.label}
                type="button"
                onClick={link.onClick}
                title={link.tooltip}
                className="px-2.5 xl:px-3 py-1.5 rounded-xl text-slate-600 hover:text-[#003366] hover:bg-slate-100/90 transition-all whitespace-nowrap cursor-pointer font-semibold"
              >
                <span>{link.label}</span>
              </button>
            )
          ))}

          {/* Panduan & Dokumentasi Dropdown */}
          <div
            ref={guidesRef}
            className="relative"
            onMouseEnter={() => setGuidesOpen(true)}
            onMouseLeave={() => setGuidesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setGuidesOpen(!guidesOpen)}
              className={`px-2.5 xl:px-3 py-1.5 rounded-xl transition-all whitespace-nowrap cursor-pointer font-semibold inline-flex items-center gap-1.5 ${
                guidesOpen
                  ? "text-[#003366] bg-slate-100/90"
                  : "text-slate-600 hover:text-[#003366] hover:bg-slate-100/90"
              }`}
              aria-expanded={guidesOpen}
              aria-haspopup="true"
            >
              <span>Panduan</span>
              <svg
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  guidesOpen ? "rotate-180 text-[#003366]" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu Popover */}
            {guidesOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                <div className="w-72 p-2 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_12px_40px_rgba(0,51,102,0.12)] space-y-1 animate-in fade-in slide-in-from-top-1 duration-150">
                  <a
                    href="#dokumentasi-statis"
                    onClick={() => setGuidesOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#009b4d] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition">
                        Dokumentasi Statis
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Panduan instalasi CSS BEM & 5 framework
                      </p>
                    </div>
                  </a>

                  <a
                    href="#ux-writing"
                    onClick={() => setGuidesOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078c8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366] transition">
                        UX Writing & Glosarium
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Standar EYD V & terminologi resmi JKN
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* BPJS Studio Visual Builder CTA */}
          <a
            href="/builder"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white text-xs font-bold shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0"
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
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-xs hover:shadow transition-all whitespace-nowrap shrink-0"
            title="Buka Situs Dokumentasi Statis PRD §5.4 di Tab Baru"
          >
            <span>Situs Docs</span>
            <span className="text-emerald-400 font-normal">↗</span>
          </a>

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-[#003366] hover:bg-slate-100 border border-slate-200 transition shrink-0 cursor-pointer"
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

      {/* Mobile Navigation Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Section 1: Modul Interaktif */}
          <div className="space-y-1">
            <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Modul Deliverables (Interaktif)
            </div>
            {primaryNavItems.map((link) => (
              link.href ? (
                <a
                  key={link.id || link.label}
                  href={link.href}
                  target={link.target || "_blank"}
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-[#009b4d] text-xs font-bold">Buka Tab Baru ↗</span>
                </a>
              ) : (
                <button
                  key={link.id || link.label}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (link.onClick) link.onClick();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="text-[#009b4d] text-xs font-bold">Buka Dialog ↗</span>
                </button>
              )
            ))}
          </div>

          {/* Section 2: Panduan & Standar */}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="px-3 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Panduan & Standar
            </div>
            <a
              href="#dokumentasi-statis"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition"
            >
              <span>Dokumentasi Statis</span>
              <span className="text-slate-400 text-xs">→</span>
            </a>
            <a
              href="#ux-writing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition"
            >
              <span>UX Writing & Glosarium</span>
              <span className="text-slate-400 text-xs">→</span>
            </a>
          </div>

          {/* Section 3: Aksi Eksternal */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <a
              href="/builder"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-3 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#009b4d] to-[#00803f] flex items-center justify-between shadow-xs transition"
            >
              <span>BPJS Studio (Visual Builder)</span>
              <span>⚡</span>
            </a>
            <a
              href="/docs/index.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-3 py-2.5 rounded-xl text-sm font-bold text-white bg-[#003366] flex items-center justify-between shadow-xs transition"
            >
              <span>Situs Dokumentasi Statis</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
