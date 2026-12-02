"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Blocks,
  BookOpen,
  ChevronDown,
  Code2,
  FileText,
  GitBranch,
  Layers,
  LayoutTemplate,
  Menu,
  Palette,
  PenTool,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";

import { BpjsCommandSearch } from "./bpjs-command-search";

type OpenMenuKey = null | "design-system" | "studio" | "guides";

export function BpjsNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<OpenMenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const localeMatch = pathname?.match(/^\/(en|id)(?:\/|$)/);
  const localePrefix = localeMatch ? `/${localeMatch[1]}` : "";
  const builderHref = `${localePrefix}/builder`;
  const mobPersonaHref = `${builderHref}?mode=mobpersona`;
  const prototypeHref = `${localePrefix}/prototype`;
  const aiGeneratorHref = `${localePrefix}/ai-generator`;
  const storybookHref = `${localePrefix}/storybook`;
  const patternsHref = `${localePrefix}/patterns`;
  const getStartedHref = `${localePrefix}/get-started`;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    if (!openDropdown) return;
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [openDropdown]);

  const dispatchModal = (eventName: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(eventName));
    }
  };

  const designSystemItems = [
    {
      label: "40+ Komponen BEM",
      desc: "Pustaka komponen resmi ber-prefiks bpjs-*",
      icon: Blocks,
      accent: "bg-emerald-50 text-[#009b4d]",
      onClick: () => dispatchModal("open-bpjs-components-modal"),
    },
    {
      label: "15 Template Skeleton",
      desc: "Login, Dashboard, Form, Detail & Error HTTP",
      icon: LayoutTemplate,
      accent: "bg-blue-50 text-[#0078c8]",
      onClick: () => dispatchModal("open-bpjs-templates-modal"),
    },
    {
      label: "Design Tokens (W3C)",
      desc: "Primitives, Semantics & Component Tokens",
      icon: Palette,
      accent: "bg-amber-50 text-amber-700",
      onClick: () => dispatchModal("open-bpjs-tokens-modal"),
    },
    {
      label: "5 Stack Framework",
      desc: "HTML5, React, Vue, Laravel & Angular",
      icon: Code2,
      accent: "bg-indigo-50 text-indigo-700",
      onClick: () => dispatchModal("open-bpjs-framework-modal"),
    },
    {
      label: "Aksesibilitas WCAG AA",
      desc: "Audit kontras, keyboard & pembaca layar",
      icon: ShieldCheck,
      accent: "bg-teal-50 text-teal-700",
      onClick: () => dispatchModal("open-bpjs-accessibility-modal"),
    },
  ];

  const studioToolsItems: {
    label: string;
    desc: string;
    href: string;
    icon: React.ComponentType<{ size?: number }>;
    iconSrc?: string;
    accent: string;
  }[] = [
    {
      label: "BPJS Visual Studio",
      desc: "Block, Kanvas Bebas, MobPersona MJKN & Code Generator",
      href: builderHref,
      icon: Layers,
      accent: "bg-emerald-50 text-[#009b4d]",
    },
    {
      label: "AI UI Generator",
      desc: "Prompt-to-UI (OpenRouter, AI Lokal & Smart Engine)",
      href: aiGeneratorHref,
      icon: Wand2,
      iconSrc: "/BPJS_Kesehatan.svg",
      accent: "bg-white border border-slate-200",
    },
    {
      label: "Prototype Flow Builder",
      desc: "Editor alur multi-layar, hotspot & Mode Play",
      href: prototypeHref,
      icon: GitBranch,
      accent: "bg-blue-50 text-[#0E64DF]",
    },
    {
      label: "Storybook Workbench",
      desc: "Uji 58 komponen BPJS & MJKN dengan Live Controls, Docs & Auto-Flutter",
      href: storybookHref,
      icon: BookOpen,
      iconSrc: "/BPJS_Kesehatan.svg",
      accent: "bg-white border border-slate-200",
    },
    {
      label: "MobPersona (MJKN Studio)",
      desc: "Simulator 6 skenario personalisasi & Kanvas Bebas 390px",
      href: `${builderHref}?mode=mobpersona`,
      icon: Smartphone,
      accent: "bg-teal-50 text-teal-700",
    },
  ];

  const toggleDropdown = (key: Exclude<OpenMenuKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header className="sticky top-2.5 sm:top-4 z-50 w-full max-w-7xl mx-auto px-3 sm:px-6">
      <nav
        ref={navRef}
        className={`w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 transition-all duration-200 ${
          scrolled
            ? "shadow-[0_10px_35px_-5px_rgba(0,51,102,0.12)] border-slate-300/80"
            : "shadow-[0_4px_25px_0_rgba(0,51,102,0.06)]"
        }`}
        aria-label="Navigasi Utama Portal BPJS Kesehatan"
      >
        {/* Left: Brand Logo & Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 group shrink-0 min-w-0"
          aria-label="Beranda Design System BPJS Kesehatan"
        >
          <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shadow-[0_2px_10px_rgba(0,155,77,0.18)] border border-emerald-100 group-hover:scale-105 transition-transform shrink-0">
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
              className="h-4 sm:h-[18px] w-auto object-contain block"
            />
            <span className="text-[10px] font-bold text-[#009b4d] block tracking-tight whitespace-nowrap">
              Design System & UI/UX
            </span>
          </div>
        </a>

        {/* Center: Clean 4-Item Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1.5 text-[13px] font-semibold text-slate-600">
          {/* 1. Design System Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("design-system")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown("design-system")}
              aria-expanded={openDropdown === "design-system"}
              aria-haspopup="true"
              className={`px-3 py-2 rounded-xl transition whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                openDropdown === "design-system"
                  ? "text-[#003366] bg-slate-100"
                  : "text-slate-600 hover:text-[#003366] hover:bg-slate-100/80"
              }`}
            >
              <span>Design System</span>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-150 ${
                  openDropdown === "design-system" ? "rotate-180 text-[#003366]" : ""
                }`}
              />
            </button>

            {openDropdown === "design-system" && (
              <div className="absolute top-full left-0 pt-2 z-50">
                <div className="w-80 p-2 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 shadow-[0_14px_40px_rgba(0,51,102,0.12)] space-y-0.5">
                  {designSystemItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition text-left cursor-pointer group"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.accent}`}
                        >
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                            {item.label}
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. Studio & Tools Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("studio")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown("studio")}
              aria-expanded={openDropdown === "studio"}
              aria-haspopup="true"
              className={`px-3 py-2 rounded-xl transition whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                openDropdown === "studio"
                  ? "text-[#003366] bg-slate-100"
                  : "text-slate-600 hover:text-[#003366] hover:bg-slate-100/80"
              }`}
            >
              <span>Studio & Tools</span>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-150 ${
                  openDropdown === "studio" ? "rotate-180 text-[#003366]" : ""
                }`}
              />
            </button>

            {openDropdown === "studio" && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                <div className="w-80 p-2 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 shadow-[0_14px_40px_rgba(0,51,102,0.12)] space-y-0.5">
                  {studioToolsItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.accent}`}
                        >
                          {item.iconSrc ? (
                            <img
                              src={item.iconSrc}
                              alt={item.label}
                              className="w-5 h-5 object-contain"
                            />
                          ) : (
                            <Icon size={16} />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366] flex items-center justify-between">
                            <span>{item.label}</span>
                            <span className="text-[10px] text-emerald-600 font-bold">↗</span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3. Direct Quick Link: MobPersona */}
          <a
            href={mobPersonaHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Buka Simulator MJKN Personalisasi & 4 Core Personas"
            className="px-3 py-2 rounded-xl text-slate-600 hover:text-[#003366] hover:bg-slate-100/80 transition whitespace-nowrap inline-flex items-center gap-1"
          >
            <span>MobPersona</span>
            <span className="text-emerald-500 text-[10px]">↗</span>
          </a>

          {/* 4. Panduan & Docs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("guides")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => toggleDropdown("guides")}
              aria-expanded={openDropdown === "guides"}
              aria-haspopup="true"
              className={`px-3 py-2 rounded-xl transition whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 ${
                openDropdown === "guides"
                  ? "text-[#003366] bg-slate-100"
                  : "text-slate-600 hover:text-[#003366] hover:bg-slate-100/80"
              }`}
            >
              <span>Panduan</span>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-150 ${
                  openDropdown === "guides" ? "rotate-180 text-[#003366]" : ""
                }`}
              />
            </button>

            {openDropdown === "guides" && (
              <div className="absolute top-full right-0 pt-2 z-50">
                <div className="w-80 p-2 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 shadow-[0_14px_40px_rgba(0,51,102,0.12)] space-y-0.5">
                  <a
                    href={getStartedHref}
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#009b4d] flex items-center justify-center shrink-0">
                      <Sparkles size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                        Get Started (Berbasis Peran)
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Panduan Desainer, Developer Web &amp; Flutter
                      </p>
                    </div>
                  </a>

                  <a
                    href={patternsHref}
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0E64DF] flex items-center justify-center shrink-0">
                      <LayoutTemplate size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                        UX Patterns &amp; Do / Don&apos;t
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Validasi NIK, Modal Kritis, Empty State &amp; Tabel
                      </p>
                    </div>
                  </a>

                  <a
                    href="#dokumentasi-statis"
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#009b4d] flex items-center justify-center shrink-0">
                      <FileText size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                        Dokumentasi Statis
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Panduan instalasi CSS BEM & 5 framework
                      </p>
                    </div>
                  </a>

                  <a
                    href="#ux-writing"
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0078c8] flex items-center justify-center shrink-0">
                      <PenTool size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                        UX Writing & Glosarium
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Standar EYD V & terminologi resmi JKN
                      </p>
                    </div>
                  </a>

                  <a
                    href="/docs/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenDropdown(null)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#003366] flex items-center justify-center shrink-0">
                      <BookOpen size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-[#003366]">
                        Situs Docs Lengkap ↗
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        Portal dokumentasi statis pengembang
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Global Search (⌘K) + 2 Crisp Primary CTAs + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <BpjsCommandSearch localePrefix={localePrefix} />

          <a
            href={aiGeneratorHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#003366] hover:bg-[#002244] text-white text-xs font-bold shadow-xs hover:shadow transition whitespace-nowrap"
            title="Buka BPJS AI UI Generator (OpenRouter & AI Lokal)"
          >
            <Sparkles size={13} className="text-emerald-400" />
            <span>AI UI</span>
          </a>

          <a
            href={builderHref}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#009b4d] to-[#00803f] hover:brightness-110 text-white text-xs font-bold shadow-xs hover:shadow transition whitespace-nowrap"
            title="Buka BPJS Visual Studio Drag & Drop Editor"
          >
            <span>BPJS Studio</span>
            <span className="text-white/85 font-normal">⚡</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl text-slate-700 hover:text-[#003366] hover:bg-slate-100 border border-slate-200 transition shrink-0 cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup Menu Navigasi" : "Buka Menu Navigasi"}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-2xl bg-white/98 backdrop-blur-2xl border border-slate-200 shadow-xl space-y-4">
          <div className="space-y-1">
            <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Design System & Standar
            </div>
            {designSystemItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="text-[#009b4d] text-xs font-bold">Buka</span>
              </button>
            ))}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Studio & Tools Interaktif
            </div>
            {studioToolsItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#003366] hover:bg-slate-100 flex items-center justify-between transition"
              >
                <span className="inline-flex items-center gap-2">
                  {item.iconSrc && (
                    <img
                      src={item.iconSrc}
                      alt=""
                      className="w-4 h-4 object-contain shrink-0"
                    />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="text-emerald-600 text-xs font-bold">↗</span>
              </a>
            ))}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Panduan & Dokumentasi
            </div>
            <a
              href={getStartedHref}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Get Started (Berbasis Peran)</span>
              <span className="text-[#009b4d] text-xs font-bold">→</span>
            </a>
            <a
              href={patternsHref}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>UX Patterns &amp; Do / Don&apos;t</span>
              <span className="text-[#0E64DF] text-xs font-bold">→</span>
            </a>
            <a
              href="#dokumentasi-statis"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Dokumentasi Statis</span>
              <span className="text-slate-400 text-xs">→</span>
            </a>
            <a
              href="#ux-writing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>UX Writing & Glosarium</span>
              <span className="text-slate-400 text-xs">→</span>
            </a>
            <a
              href="/docs/index.html"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between"
            >
              <span>Situs Docs Lengkap</span>
              <span className="text-emerald-600 text-xs font-bold">↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
