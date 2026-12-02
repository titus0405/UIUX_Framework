"use client";

import { useEffect, useRef, useState } from "react";
import type { MjknContrastMode } from "./mob-persona-data";

export interface MjknWelcomeSplashProps {
  personaName: string;
  contrastMode: MjknContrastMode;
  largeFont: boolean;
  onComplete: () => void;
  durationSec?: number;
  brandTitle?: string;
  tagline?: string;
  stayOpen?: boolean;
}

/**
 * Konsep A — "Gotong Royong Bloom"
 * Uses the exact 16 vector paths from apps/web/app/icon.svg grouped into:
 *  - Center 4 green interlocking arrows (#3c893f)
 *  - 4 outer gotong-royong figures (clockwise stagger: top-left blue, top-right green, bottom-right blue, bottom-left green)
 */
export function MjknWelcomeSplash({
  personaName,
  contrastMode,
  largeFont,
  onComplete,
  durationSec = 4,
  brandTitle = "BPJS Kesehatan",
  tagline = "Dengan Gotong Royong, Semua Tertolong",
  stayOpen = false,
}: MjknWelcomeSplashProps) {
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const clampedSec = Math.max(1.5, Math.min(10, Number(durationSec) || 4));
  const progressDurationSec = Math.max(1, Number((clampedSec - 0.45).toFixed(2)));

  useEffect(() => {
    if (stayOpen) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const totalMs = Math.round(clampedSec * 1000);
    const fadeAt = prefersReduced ? 1200 : Math.max(900, totalMs - 350);
    const doneAt = prefersReduced ? 1500 : totalMs;

    const fadeTimer = window.setTimeout(() => setExiting(true), fadeAt);
    const doneTimer = window.setTimeout(() => onCompleteRef.current(), doneAt);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [clampedSec, stayOpen]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => onCompleteRef.current(), 180);
  };

  const isDark = contrastMode === "dark";
  const isAaa = contrastMode === "high-contrast";

  const bgStyle = isDark
    ? "linear-gradient(165deg, #09172E 0%, #0F2342 55%, #0A2E2B 100%)"
    : isAaa
    ? "linear-gradient(165deg, #FFFFFF 0%, #EDF5FF 60%, #ECFDF5 100%)"
    : "linear-gradient(165deg, #F2F9FF 0%, #FFFFFF 55%, #EEFBF3 100%)";

  const titleColor = isDark ? "#FFFFFF" : isAaa ? "#001E42" : "#003366";
  const subColor = isDark ? "#CBD5E1" : isAaa ? "#0F172A" : "#475569";
  const greetingBg = isDark
    ? "rgba(255,255,255,0.10)"
    : isAaa
    ? "#003366"
    : "rgba(14,100,223,0.08)";
  const greetingText = isDark ? "#F8FAFC" : isAaa ? "#FFFFFF" : "#0E64DF";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Selamat datang di Mobile JKN, ${personaName}`}
      style={{ background: bgStyle }}
      className={`absolute inset-0 z-40 flex flex-col items-center justify-between px-6 py-5 select-none transition-opacity duration-300 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Bar: Subtle Skip Button */}
      <div className="w-full flex items-center justify-between">
        <span
          className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
            isDark
              ? "bg-white/10 text-emerald-300 border border-white/15"
              : "bg-emerald-50 text-[#00803f] border border-emerald-200"
          }`}
        >
          Mobile JKN
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition cursor-pointer ${
            isDark
              ? "bg-white/10 hover:bg-white/20 text-white border-white/20"
              : "bg-white/90 hover:bg-slate-100 text-slate-700 border-slate-300"
          }`}
        >
          Lewati
        </button>
      </div>

      {/* Center Stage: Choreographed BPJS Gotong Royong Bloom SVG */}
      <div className="flex flex-col items-center text-center gap-4 my-auto w-full">
        <div className="relative flex items-center justify-center">
          {/* Soft expanding brand halo */}
          <span
            aria-hidden="true"
            className="bpjs-bloom-halo absolute w-28 h-28 rounded-full pointer-events-none"
            style={{
              background: isDark
                ? "radial-gradient(circle, rgba(0,155,77,0.38) 0%, rgba(14,100,223,0.22) 55%, transparent 72%)"
                : "radial-gradient(circle, rgba(0,155,77,0.22) 0%, rgba(14,100,223,0.16) 55%, transparent 72%)",
            }}
          />

          {/* White squircle container guarantees true BPJS brand colors & WCAG AAA contrast in every mode */}
          <div className="relative w-24 h-24 rounded-[26px] bg-white border border-slate-200/90 shadow-[0_14px_34px_-8px_rgba(0,51,102,0.22)] flex items-center justify-center p-3.5">
            <svg
              version="1.2"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 77 78"
              width="66"
              height="67"
              aria-hidden="true"
              className="overflow-visible"
            >
              {/* Layer 1: Center 4 interlocking green arrows */}
              <g className="bpjs-bloom-core" style={{ transformOrigin: "38.5px 39px" }}>
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m29.19 48.56l6.23-5.6h-6.9v-7.69h3.25l-6.08-5.51-5.84 5.42h2.98v9.24c0.02 2.86 0.5 4.15 2.98 4.18z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m47.99 29.8l-6.23 5.6h6.9v7.69h-3.25l6.08 5.51 5.83-5.42h-2.98v-9.24c-0.02-2.86-0.49-4.15-2.98-4.18z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m47.97 48.58l-5.6-6.23v6.9h-7.69v-3.25l-5.52 6.08 5.43 5.83v-2.98h9.24c2.86-0.02 4.15-0.49 4.18-2.98z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m29.21 29.78l5.59 6.23v-6.9h7.7v3.25l5.51-6.08-5.42-5.84v2.98h-9.24c-2.86 0.02-4.16 0.5-4.19 2.98z"
                />
              </g>

              {/* Layer 2A: Top-Left Blue Figure (#1c4596) */}
              <g
                className="bpjs-bloom-fig bpjs-bloom-fig-1"
                style={{ transformOrigin: "18px 18px" }}
              >
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m4.36 22.02c-0.78 1.26-1.45 1.26-2.04 6.61-0.6 5.34 2.8 10.97 2.8 10.97 0 0-0.35-2.58 1.27-4.71 1.63-2.13 4.87-5.29 6.39-7.42 1.52-2.13 1.91-4.85 1.91-4.85-1.4 0.64-2.95 0.99-4.59 0.99-2.1 0-4.06-0.58-5.74-1.59z"
                />
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m17.95 12.62c0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88 4.36 0 7.88 3.53 7.88 7.88z"
                />
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m19.04 5.99c0 0 6.05-4.37 12.13-5.22 6.08-0.85 14.8 0.6 14.8 0.6 0 0-4.2 0.3-6.82 1.83-2.61 1.54-4.7 3.89-7.8 6.69-3.1 2.79-5.29 4.62-7.48 5.65-1.41 0.67-2.62 0.83-3.3 0.86q0.65-1.78 0.66-3.78c0-2.48-0.82-4.78-2.19-6.63z"
                />
              </g>

              {/* Layer 2B: Top-Right Green Figure (#3c893f) */}
              <g
                className="bpjs-bloom-fig bpjs-bloom-fig-2"
                style={{ transformOrigin: "59px 18px" }}
              >
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m55.39 4.58c-1.25-0.79-1.26-1.45-6.6-2.05-5.34-0.59-10.98 2.8-10.98 2.8 0 0 2.59-0.35 4.72 1.28 2.12 1.62 5.28 4.86 7.41 6.38 2.13 1.52 4.85 1.92 4.85 1.92-0.63-1.4-0.98-2.96-0.98-4.59 0-2.1 0.58-4.06 1.58-5.74z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m64.79 18.17c-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88 4.35 0 7.88 3.53 7.88 7.88 0 4.35-3.53 7.88-7.88 7.88z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m71.43 19.26c0 0 4.37 6.05 5.22 12.13 0.85 6.08-0.61 14.8-0.61 14.8 0 0-0.29-4.21-1.83-6.82-1.53-2.62-3.89-4.7-6.68-7.8-2.8-3.1-4.62-5.29-5.66-7.48-0.66-1.41-0.82-2.62-0.85-3.3q1.78 0.64 3.77 0.65c2.49 0 4.78-0.81 6.63-2.18z"
                />
              </g>

              {/* Layer 2C: Bottom-Right Blue Figure (#1c4596) */}
              <g
                className="bpjs-bloom-fig bpjs-bloom-fig-3"
                style={{ transformOrigin: "59px 60px" }}
              >
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m72.81 56.34c0.79-1.26 1.45-1.27 2.05-6.61 0.59-5.34-2.8-10.97-2.8-10.97 0 0 0.35 2.58-1.28 4.71-1.62 2.13-4.86 5.29-6.38 7.42-1.52 2.12-1.92 4.85-1.92 4.85 1.4-0.64 2.96-0.99 4.59-0.99 2.1 0 4.07 0.58 5.74 1.59z"
                />
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m59.22 65.74c0-4.36 3.53-7.89 7.88-7.89 4.36 0 7.88 3.53 7.88 7.89 0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88z"
                />
                <path
                  fillRule="evenodd"
                  fill="#1c4596"
                  d="m58.14 72.37c0 0-6.05 4.37-12.13 5.22-6.08 0.85-14.81-0.61-14.81-0.61 0 0 4.21-0.29 6.82-1.83 2.62-1.53 4.7-3.88 7.8-6.68 3.1-2.79 5.29-4.62 7.48-5.65 1.41-0.67 2.62-0.83 3.31-0.86q-0.65 1.78-0.66 3.78c0 2.48 0.81 4.77 2.19 6.63z"
                />
              </g>

              {/* Layer 2D: Bottom-Left Green Figure (#3c893f) */}
              <g
                className="bpjs-bloom-fig bpjs-bloom-fig-4"
                style={{ transformOrigin: "18px 60px" }}
              >
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m21.78 73.78c1.26 0.79 1.27 1.45 6.61 2.04 5.34 0.6 10.97-2.79 10.97-2.79 0 0-2.58 0.35-4.71-1.28-2.13-1.63-5.29-4.86-7.42-6.38-2.12-1.52-4.85-1.92-4.85-1.92 0.64 1.4 0.99 2.95 0.99 4.59 0 2.1-0.58 4.06-1.59 5.74z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m12.38 60.19c4.36 0 7.88 3.53 7.88 7.88 0 4.35-3.52 7.88-7.88 7.88-4.35 0-7.88-3.53-7.88-7.88 0-4.35 3.53-7.88 7.88-7.88z"
                />
                <path
                  fillRule="evenodd"
                  fill="#3c893f"
                  d="m5.75 59.1c0 0-4.37-6.05-5.22-12.13-0.85-6.08 0.61-14.8 0.61-14.8 0 0 0.29 4.21 1.83 6.82 1.53 2.61 3.88 4.7 6.68 7.8 2.79 3.1 4.62 5.29 5.65 7.48 0.67 1.41 0.83 2.62 0.86 3.3q-1.78-0.64-3.78-0.65c-2.48 0-4.77 0.81-6.63 2.18z"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Brand Title + Personalized Greeting (safe for +130% largeFont) */}
        <div className="bpjs-bloom-rise space-y-2 max-w-[290px]">
          <div
            className="inline-flex items-center px-3 py-1 rounded-full font-bold"
            style={{
              backgroundColor: greetingBg,
              color: greetingText,
              fontSize: largeFont ? "12.5px" : "11.5px",
            }}
          >
            Selamat datang, {personaName}
          </div>
          <h2
            className="font-extrabold tracking-tight leading-snug m-0"
            style={{
              color: titleColor,
              fontSize: largeFont ? "20px" : "18px",
            }}
          >
            {brandTitle}
          </h2>
          <p
            className="m-0 font-medium leading-relaxed"
            style={{
              color: subColor,
              fontSize: largeFont ? "12.5px" : "11.5px",
            }}
          >
            {tagline}
          </p>
        </div>
      </div>

      {/* Bottom Thin Progress Bar */}
      <div className="w-full max-w-[200px] space-y-1.5 text-center">
        <div
          className={`w-full h-1 rounded-full overflow-hidden ${
            isDark ? "bg-white/15" : "bg-slate-200"
          }`}
        >
          <div
            className="bpjs-bloom-progress h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #0E64DF 0%, #009b4d 100%)",
              animationDuration: `${progressDurationSec}s`,
            }}
          />
        </div>
        <div
          className="text-[10px] font-semibold"
          style={{ color: subColor }}
        >
          Menyiapkan beranda personal Anda...
        </div>
      </div>
    </div>
  );
}
