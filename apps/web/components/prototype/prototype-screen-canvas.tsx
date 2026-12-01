"use client";

import React from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  CloudUpload,
  Coins,
  Copy,
  CreditCard,
  Fingerprint,
  Flame,
  Footprints,
  Heart,
  Home,
  Info,
  LayoutGrid,
  MapPin,
  Search,
  SlidersHorizontal,
  User,
  X,
} from "lucide-react";
import {
  SCREEN_TEMPLATE_CATALOG,
  type PrototypeHotspot,
  type PrototypeScreen,
} from "@/lib/prototype/prototype-store";

export interface PrototypeScreenCanvasProps {
  screen: PrototypeScreen;
  mode: "edit" | "play";
  showHotspotHints: boolean;
  selectedHotspotId: string | null;
  onSelectHotspot?: (hotspot: PrototypeHotspot) => void;
  onTriggerHotspot?: (hotspot: PrototypeHotspot) => void;
  onCanvasClickToAdd?: (xPct: number, yPct: number) => void;
  targetNameLookup: (targetId: string) => string;
}

/**
 * Renders the visual backdrop for a prototype screen (either MJKN Mobile DS 1.1
 * or an official BPJS Web HTML template), overlaid with interactive hotspots.
 */
export function PrototypeScreenCanvas({
  screen,
  mode,
  showHotspotHints,
  selectedHotspotId,
  onSelectHotspot,
  onTriggerHotspot,
  onCanvasClickToAdd,
  targetNameLookup,
}: PrototypeScreenCanvasProps) {
  const meta = SCREEN_TEMPLATE_CATALOG.find((t) => t.id === screen.template);

  const handleSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== "edit" || !onCanvasClickToAdd) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(2, Math.min(72, Math.round(((e.clientX - rect.left) / rect.width) * 100 - 12)));
    const yPct = Math.max(2, Math.min(88, Math.round(((e.clientY - rect.top) / rect.height) * 100 - 4)));
    onCanvasClickToAdd(xPct, yPct);
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none bg-white"
      onClick={handleSurfaceClick}
      style={{ cursor: mode === "edit" ? "crosshair" : "default" }}
    >
      {/* Underlying Screen Visual (pointer-events-none so hotspots stay crisp & clickable) */}
      <div className="w-full h-full pointer-events-none">
        {meta?.webFile ? (
          <iframe
            title={screen.name}
            src={`/bpjs-templates/${meta.webFile}.html`}
            className="w-full h-full border-0 bg-white"
          />
        ) : (
          <MjknVisualMock template={screen.template} />
        )}
      </div>

      {/* Interactive Hotspot Overlays */}
      {screen.hotspots.map((hs) => {
        const isSelected = mode === "edit" && selectedHotspotId === hs.id;
        const targetLabel = targetNameLookup(hs.targetScreenId);

        return (
          <button
            key={hs.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (mode === "edit") {
                onSelectHotspot?.(hs);
              } else {
                onTriggerHotspot?.(hs);
              }
            }}
            style={{
              left: `${hs.x}%`,
              top: `${hs.y}%`,
              width: `${hs.w}%`,
              height: `${hs.h}%`,
            }}
            className={`absolute rounded-xl transition-all flex flex-col items-center justify-center p-1 text-center cursor-pointer ${
              mode === "edit"
                ? isSelected
                  ? "bg-[#0E64DF]/25 border-2 border-[#0E64DF] ring-4 ring-[#0E64DF]/20 z-20"
                  : "bg-emerald-500/20 border-2 border-dashed border-emerald-600 hover:bg-emerald-500/30 z-10"
                : showHotspotHints
                ? "bg-[#0E64DF]/15 border-2 border-[#0E64DF]/75 hover:bg-[#0E64DF]/25 animate-pulse z-20"
                : "bg-transparent hover:bg-[#0E64DF]/10 border border-transparent z-20"
            }`}
            title={`${hs.label} → ${targetLabel} (${hs.transition})`}
          >
            {(mode === "edit" || showHotspotHints) && (
              <span className="px-2 py-0.5 rounded-md bg-slate-900/90 text-white text-[10px] font-bold shadow-sm max-w-full truncate">
                {hs.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// =============================================================================
// FAITHFUL VISUAL PREVIEWS FOR MJKN PERSONALISASI SCREENS (DS 1.1)
// =============================================================================

function MjknVisualMock({ template }: { template: string }) {
  if (template === "mjkn-scenario-select") {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center px-8 gap-3"
        style={{ background: "linear-gradient(180deg, #EEF6FF 0%, #FFFFFF 55%)" }}
      >
        <div className="text-sm font-bold text-[#090A0A] mb-1">Pilih salah satu:</div>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="w-full py-2.5 px-4 rounded-[12px] bg-[#0E64DF] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs"
          >
            <span>Skenario {n}</span>
            <ChevronRight size={14} />
          </div>
        ))}
      </div>
    );
  }

  if (template === "mjkn-welcome") {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-4"
        style={{ background: "linear-gradient(180deg, #EEF6FF 0%, #FFFFFF 45%)" }}
      >
        <ArrowLeft size={18} className="text-[#090A0A]" />
        <div className="my-auto flex flex-col items-center text-center space-y-4">
          <div className="w-28 h-28 rounded-2xl bg-white border border-[#D6E6FA] flex items-center justify-center relative shadow-xs">
            <User size={46} className="text-[#0E64DF]" />
            <span className="w-8 h-8 rounded-full bg-[#0E64DF] text-white flex items-center justify-center absolute -right-2 bottom-4 shadow-sm">
              <Fingerprint size={16} />
            </span>
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-[#090A0A]">Selamat Datang Kembali</h4>
            <p className="text-[11px] text-[#737373] leading-relaxed">
              Silakan pilih metode masuk untuk mulai mengakses layanan Mobile JKN Anda.
            </p>
          </div>
          <div className="w-full space-y-2.5 pt-1">
            <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-xs font-semibold flex items-center justify-center gap-1.5">
              <User size={14} /> Masuk dengan akun
            </div>
            <div className="text-[10px] text-[#909090]">atau</div>
            <div className="w-full py-2.5 rounded-[10px] border border-[#D6D6D6] bg-white text-[#090A0A] text-xs font-semibold flex items-center justify-center gap-1.5">
              <Fingerprint size={14} /> Masuk dengan biometrik
            </div>
          </div>
        </div>
        <div className="text-[11px] text-center text-[#737373]">
          Belum punya akun? <span className="font-semibold text-[#0E64DF]">Daftar sekarang</span>
        </div>
      </div>
    );
  }

  if (template === "mjkn-menu-sheet") {
    return (
      <div className="w-full h-full flex flex-col justify-end bg-slate-900/20">
        <div className="h-[92%] bg-white rounded-t-[24px] p-4 flex flex-col justify-between shadow-xl">
          <div className="space-y-3 overflow-hidden">
            <div className="w-10 h-1 rounded-full bg-[#D6D6D6] mx-auto" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#090A0A]">Atur Menu Pilihanmu</span>
              <X size={16} className="text-[#090A0A]" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#090A0A]">Pengaturan Layanan Pilihan</div>
              <p className="text-[10px] text-[#737373] mt-0.5 leading-snug">
                Anda bisa menambahkan hingga <strong>6 Layanan</strong> dan minimal <strong>3 layanan</strong>.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: "Antrean Faskes", svg: "/mjkn-icons/antrean-faskes.svg" },
                { label: "Info Peserta", svg: "/mjkn-icons/info-peserta.svg" },
                { label: "Info Iuran", svg: "/mjkn-icons/info-iuran.svg" },
                { label: "Ubah Data", svg: "/mjkn-icons/ubah-data.svg" },
                { label: "Tambah Peserta", svg: "/mjkn-icons/tambah-peserta.svg" },
                { label: "Telehealth", svg: "/mjkn-icons/telehealth.svg" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-0.5">
                  <div className="relative w-10 h-10 flex items-center justify-center">
                    <img src={s.svg} alt={s.label} className="w-10 h-10 object-contain" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#EA2E2B] text-white text-[10px] font-black flex items-center justify-center absolute -top-0.5 -right-0.5">
                      −
                    </span>
                  </div>
                  <span className="text-[9px] text-[#090A0A] font-medium line-clamp-1">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="h-1.5 -mx-4 bg-[#F4F4F4]" />
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#090A0A]">Pilih Layanan</div>
              <div className="h-8 px-2.5 rounded-[10px] border border-[#D6D6D6] flex items-center gap-2 text-[11px] text-[#909090]">
                <Search size={12} /> Cari layanan
              </div>
              <div className="flex gap-1.5 text-[10px]">
                <span className="px-2 py-0.5 rounded-full border border-[#0E64DF] bg-[#F3F8FF] text-[#0E64DF] font-semibold">
                  Semua 23
                </span>
                <span className="px-2 py-0.5 rounded-full border border-[#D6D6D6] text-[#737373]">
                  Kesehatan 7
                </span>
                <span className="px-2 py-0.5 rounded-full border border-[#D6D6D6] text-[#737373]">
                  Kepesertaan
                </span>
              </div>
            </div>
          </div>
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Simpan
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-loading") {
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 bg-white">
        <ArrowLeft size={18} className="text-[#090A0A]" />
        <div className="my-auto flex flex-col items-center text-center gap-4">
          <div className="w-24 h-24 rounded-full bg-[#F3F8FF] flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#0E64DF] flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0E64DF]">
                <CloudUpload size={18} />
              </div>
            </div>
          </div>
          <div className="text-xs font-medium text-[#090A0A]">
            Harap tunggu, sedang memproses ...
          </div>
        </div>
        <div className="h-4" />
      </div>
    );
  }

  if (template === "mjkn-select-queue") {
    return (
      <div className="w-full h-full flex flex-col justify-end bg-slate-900/25">
        <div className="bg-white rounded-t-[24px] p-4 space-y-3 shadow-xl">
          <div className="w-10 h-1 rounded-full bg-[#D6D6D6] mx-auto" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#090A0A]">Pilih Peserta</span>
            <X size={16} className="text-[#090A0A]" />
          </div>
          <div className="divide-y divide-[#F1F5F9]">
            {[
              { name: "Budiarto Ramdhani", card: "0001234567890", active: true },
              { name: "Karlina Maheira", card: "0001234567890", active: false },
              { name: "Andrian Riandi", card: "0001234567890", active: false },
            ].map((m) => (
              <div key={m.name} className="py-2.5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#090A0A]">{m.name}</div>
                  <div className="text-[11px] text-[#737373]">{m.card}</div>
                </div>
                <span
                  className={
                    m.active
                      ? "w-4 h-4 rounded-full border-[5px] border-[#0E64DF]"
                      : "w-4 h-4 rounded-full border border-[#D6D6D6]"
                  }
                />
              </div>
            ))}
          </div>
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Terapkan
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-visit-reminder") {
    return (
      <div className="w-full h-full flex flex-col justify-end bg-slate-900/25">
        <div className="h-[80%] bg-white rounded-t-[24px] p-4 flex flex-col justify-between shadow-xl">
          <div className="space-y-3">
            <div className="w-10 h-1 rounded-full bg-[#D6D6D6] mx-auto" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#090A0A]">Pengingat Jadwal Kunjungan</span>
              <X size={16} className="text-[#090A0A]" />
            </div>
            <div className="flex justify-center py-2">
              <div className="w-16 h-16 rounded-2xl bg-[#F3F8FF] border border-[#CFE0F9] flex items-center justify-center text-[#0E64DF]">
                <Calendar size={34} />
              </div>
            </div>
            <p className="text-xs text-[#090A0A] leading-relaxed">
              Anda memiliki jadwal pemeriksaan yang sudah terdaftar. Periksa kembali informasi berikut sebelum berkunjung.
            </p>
            <div className="p-3 rounded-[14px] bg-[#F4F4F4] divide-y divide-[#E5E7EB] space-y-2 text-xs">
              <div className="pb-1.5">
                <div className="font-bold text-[#090A0A]">Nama</div>
                <div className="text-[#090A0A]">Budi Riduanto</div>
              </div>
              <div className="py-1.5">
                <div className="font-bold text-[#090A0A]">Faskes</div>
                <div className="text-[#090A0A]">Klinik Medika Meruya</div>
              </div>
              <div className="pt-1.5">
                <div className="font-bold text-[#090A0A]">Tanggal &amp; Waktu Kunjungan</div>
                <div className="text-[#090A0A]">05 Nov 2026 10:00 WIB</div>
              </div>
            </div>
          </div>
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Cek tiket antrean
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-onboarding") {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-4"
        style={{ background: "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 50%)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            <span className="w-4 h-1.5 rounded-full bg-[#0E64DF]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6D6D6]" />
          </div>
          <span className="text-xs font-semibold text-[#0E64DF]">Lewati</span>
        </div>
        <div className="space-y-2 mt-4">
          <h4 className="text-lg font-bold text-[#009736] leading-snug">
            Layanan Kesehatan dalam Genggaman
          </h4>
          <p className="text-xs text-[#090A0A]">
            Mulai dari konsultasi dokter hingga cari faskes terdekat dalam satu aplikasi.
          </p>
        </div>
        <div className="my-auto flex justify-center">
          <div className="w-32 h-32 rounded-2xl bg-[#F3F8FF] border border-[#D6D6D6] flex items-center justify-center text-[#0E64DF]">
            <MapPin size={52} />
          </div>
        </div>
        <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
          Selanjutnya
        </div>
      </div>
    );
  }

  if (template === "mjkn-login") {
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 bg-white">
        <div className="space-y-3">
          <ArrowLeft size={18} className="text-[#090A0A]" />
          <div>
            <h4 className="text-lg font-bold text-[#090A0A]">Masuk Akun</h4>
            <p className="text-xs text-[#737373]">Silakan masuk untuk mengakses layanan JKN Anda.</p>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-[#090A0A]">NIK / No. JKN</div>
            <div className="px-3 py-2 rounded-[10px] border border-[#D6D6D6] text-xs text-[#090A0A]">
              3404071204640001
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-[#090A0A]">Password</div>
            <div className="px-3 py-2 rounded-[10px] border border-[#D6D6D6] text-xs text-[#090A0A]">
              ••••••••••
            </div>
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-1 px-3 py-2 rounded-[10px] border border-[#D6D6D6] text-xs text-[#090A0A]">
              5C2QJ
            </div>
            <div className="px-3 py-2 rounded-[10px] bg-[#F4F4F4] text-xs font-bold tracking-widest line-through text-[#090A0A]">
              5C2QJ
            </div>
          </div>
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Masuk
          </div>
        </div>
        <div className="text-[10px] text-center text-[#737373]">
          Syarat Ketentuan dan Kebijakan BPJS Kesehatan
        </div>
      </div>
    );
  }

  if (template === "mjkn-referral") {
    return (
      <div className="w-full h-full flex flex-col justify-between bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between shrink-0">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Rujukan Fasilitas Kesehatan</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-3.5 space-y-2.5 overflow-hidden">
          <div className="space-y-1">
            <div className="text-[11px] font-medium text-[#090A0A]">Peserta Rujukan</div>
            <div className="px-3 py-2 rounded-[10px] border border-[#D6D6D6] flex items-center justify-between text-xs text-[#090A0A]">
              <span>Budiarto Ramdhani</span>
              <ChevronRight size={14} className="rotate-90 text-[#737373]" />
            </div>
          </div>

          <div className="relative p-3.5 rounded-[16px] border border-[#D6D6D6] space-y-2.5 bg-white">
            <span className="w-3.5 h-3.5 rounded-full border border-[#D6D6D6] bg-white absolute -left-2 top-[128px]" />
            <span className="w-3.5 h-3.5 rounded-full border border-[#D6D6D6] bg-white absolute -right-2 top-[128px]" />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] text-[#737373]">No. Rujukan</div>
                <div className="text-[11px] font-semibold text-[#090A0A] truncate">
                  090101000825P000001.SRKDXXdPN...
                </div>
              </div>
              <Copy size={14} className="text-[#0E64DF] shrink-0 mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-[10px] text-[#737373]">Kode Booking</div>
                <div className="text-[11px] text-[#737373]">Belum didapat</div>
              </div>
              <div>
                <div className="text-[10px] text-[#737373]">No. Antrean</div>
                <div className="text-[11px] text-[#737373]">Belum didapat</div>
              </div>
            </div>
            <div className="border-t border-dashed border-[#D6D6D6] pt-2 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-[#737373]">Fasilitas Kesehatan</div>
                <div className="text-xs font-semibold text-[#090A0A]">RSUD Kemayoran</div>
              </div>
              <span className="text-[11px] font-semibold text-[#0E64DF] inline-flex items-center">
                Detail <ChevronRight size={13} />
              </span>
            </div>
            <div className="border-t border-[#F1F5F9] pt-2">
              <div className="text-[10px] text-[#737373]">Rujukan Faskes Tingkat Pertama</div>
              <div className="text-xs font-semibold text-[#090A0A]">Penyakit Dalam</div>
            </div>
            <div className="w-full py-2 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
              Buat antrean
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-create-queue") {
    return (
      <div className="w-full h-full flex flex-col justify-between bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between shrink-0">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Buat Antrean</span>
          <span className="px-2 py-0.5 rounded-full border border-[#ADADAD] text-[10px] font-semibold text-[#090A0A]">
            1 dari 2
          </span>
        </div>
        <div className="flex-1 p-3.5 space-y-2.5 overflow-hidden">
          <div className="rounded-[14px] border border-[#E5E7EB] overflow-hidden">
            <div className="px-3 py-1.5 bg-[#F4F4F4] flex items-center gap-1.5 text-[10px] text-[#090A0A]">
              <span className="w-4 h-4 rounded-full bg-[#0E64DF] text-white inline-flex items-center justify-center">
                <Info size={10} />
              </span>
              <span>Pilih fasilitas kesehatan.</span>
            </div>
            <div className="p-2.5 space-y-2 bg-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#737373]">Faskes Tingkat Pertama</div>
                  <div className="text-xs font-semibold text-[#090A0A]">Klinik Meruya Medika</div>
                  <div className="text-[10px] font-semibold text-[#0E64DF]">Detail</div>
                </div>
                <span className="w-4 h-4 rounded-full border-[5px] border-[#0E64DF]" />
              </div>
              <div className="border-t border-dashed border-[#E5E7EB] pt-2 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#737373]">Faskes Gigi</div>
                  <div className="text-xs font-semibold text-[#090A0A]">Drg. Amanda Daria</div>
                </div>
                <span className="w-4 h-4 rounded-full border border-[#D6D6D6]" />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold text-[#090A0A]">Jadwal Kunjungan</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 rounded-[10px] border border-[#0E64DF] bg-[#F3F8FF] flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#090A0A] flex items-center gap-1">
                    <Calendar size={10} /> Hari ini
                  </div>
                  <div className="text-[11px] font-bold text-[#090A0A]">20 Jun 2026</div>
                </div>
                <span className="w-4 h-4 rounded-full bg-[#0E64DF] text-white inline-flex items-center justify-center">
                  <Check size={10} />
                </span>
              </div>
              <div className="p-2 rounded-[10px] border border-[#D6D6D6] bg-white">
                <div className="text-[10px] text-[#737373] flex items-center gap-1">
                  <Calendar size={10} /> Besok
                </div>
                <div className="text-[11px] font-medium text-[#737373]">21 Jun 2026</div>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[11px] font-semibold text-[#090A0A]">Poli Tujuan &amp; Tenaga Medis</div>
            <div className="px-2.5 py-1.5 rounded-[10px] border border-[#D6D6D6] text-[11px] text-[#090A0A]">
              Poli Umum • Dr. Amanda Daria
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Demam", "Batuk", "Pilek"].map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#0E64DF] bg-[#F3F8FF] text-[10px] font-semibold text-[#0E64DF]"
              >
                <CheckCircle2 size={10} /> {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="p-3.5 pt-1">
          <div className="w-full py-2 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Buat antrean
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-ticket") {
    return (
      <div className="w-full h-full flex flex-col bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between shrink-0">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Tiket Antrean</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-3.5 space-y-2.5 overflow-hidden">
          <div className="p-2 rounded-[10px] border border-[#D6D6D6] flex items-center gap-2 text-[11px] text-[#090A0A]">
            <CheckCircle2 size={15} className="text-[#009736] shrink-0" />
            <span>Selamat! antrean Anda berhasil dibuat.</span>
          </div>

          <div className="relative p-3.5 rounded-[16px] border border-[#D6D6D6] space-y-2.5 bg-white">
            <span className="w-3.5 h-3.5 rounded-full border border-[#D6D6D6] bg-white absolute -left-2 top-[120px]" />
            <span className="w-3.5 h-3.5 rounded-full border border-[#D6D6D6] bg-white absolute -right-2 top-[120px]" />
            <div className="text-center">
              <div className="text-[11px] text-[#737373]">Nomor Antrean Fasilitas Kesehatan</div>
              <div className="text-3xl font-bold text-[#0E64DF] leading-tight">A-25</div>
            </div>
            <div className="p-2 rounded-[10px] bg-[#F4F4F4] text-center">
              <div className="text-[10px] text-[#737373]">Anda mengambil antrean untuk</div>
              <div className="text-[11px] font-semibold text-[#090A0A]">Selasa, 16 Jun 2026 09:00 WIB</div>
            </div>
            <div className="border-t border-dashed border-[#D6D6D6] pt-2 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-[#737373]">21 Jun 2026, 09:00 - 12:00 WIB</div>
                <div className="text-xs font-semibold text-[#090A0A]">Klinik Meruya Medika</div>
              </div>
              <span className="text-[11px] font-semibold text-[#0E64DF]">Detail ›</span>
            </div>
            <div className="text-[11px] text-[#090A0A] border-t border-[#F1F5F9] pt-1.5">
              <span className="text-[#737373]">Poli Umum • </span>
              <strong>Dr. Amanda Daria</strong>
            </div>

            {/* Vertical Status Stepper (exact Figma Sub-13.png) */}
            <div className="border-t border-dashed border-[#D6D6D6] pt-2 space-y-1.5 text-left">
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0E64DF] text-white inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={10} />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#090A0A]">Ruang Tunggu</div>
                  <div className="text-[9px] text-[#737373]">Anda sedang menunggu giliran dilayani di Poli.</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full border border-[#D6D6D6] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ADADAD]" />
                </span>
                <div>
                  <div className="text-[11px] font-semibold text-[#737373]">Poli Umum</div>
                  <div className="text-[9px] text-[#909090]">Pemeriksaan sedang berlangsung.</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full border border-[#D6D6D6] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ADADAD]" />
                </span>
                <div className="text-[11px] font-semibold text-[#737373]">Selesai</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-invoice") {
    return (
      <div className="w-full h-full flex flex-col justify-between bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between shrink-0">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Info Iuran</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-3.5 space-y-2.5 overflow-hidden">
          {/* Total Tagihan Summary Card (exact Figma Sub-7.png) */}
          <div className="rounded-[14px] border border-[#E5E7EB] bg-[#F8FAFC] overflow-hidden">
            <div className="p-3 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] text-[#737373]">Total tagihan</div>
                  <div className="text-base font-bold text-[#090A0A]">Rp 300.000</div>
                </div>
                <span className="text-[10px] font-semibold text-[#090A0A] inline-flex items-center gap-1">
                  <Calendar size={11} /> Juni 2026
                </span>
              </div>
              <div className="bg-white rounded-[10px] p-2 grid grid-cols-3 divide-x text-center">
                <div>
                  <div className="text-[9px] text-[#737373]">Jumlah peserta</div>
                  <div className="text-xs font-bold text-[#090A0A]">3</div>
                </div>
                <div>
                  <div className="text-[9px] text-[#737373]">Sudah bayar</div>
                  <div className="text-xs font-bold text-[#090A0A]">2</div>
                </div>
                <div>
                  <div className="text-[9px] text-[#737373]">Belum bayar</div>
                  <div className="text-xs font-bold text-[#E60400]">1</div>
                </div>
              </div>
            </div>
            <div className="px-3 py-1.5 bg-[#0E64DF] text-white text-[10px] flex items-center gap-1.5">
              <Info size={11} />
              <span>Bayar sebelum tanggal 10 setiap bulannya.</span>
            </div>
          </div>

          <div className="text-xs font-bold text-[#090A0A]">Detail Peserta</div>

          {[
            { name: "Budiarto Ramdhani", amt: "Lunas", saldo: "Rp 0", due: false },
            { name: "Agustian Radian", amt: "Rp 150.000", saldo: "Rp 50.000", due: true },
          ].map((inv) => (
            <div
              key={inv.name}
              className="relative overflow-hidden p-3 rounded-[14px] border space-y-1.5 bg-white"
              style={{ borderColor: inv.due ? "#E60400" : "#D6D6D6" }}
            >
              <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center -rotate-12 opacity-[0.06] font-mono text-[9px] font-bold">
                0001234567890 • 25-05-2026
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[9px] font-semibold"
                    style={{
                      borderColor: inv.due ? "#FDEDED" : "#EAF7EF",
                      color: inv.due ? "#E60400" : "#009736",
                    }}
                  >
                    {inv.due ? (
                      <AlertTriangle size={10} className="text-[#E60400]" />
                    ) : (
                      <CheckCircle2 size={10} className="text-[#009736]" />
                    )}
                    {inv.due ? "Belum bayar" : "Sudah bayar"}
                  </span>
                  <div className="text-xs font-bold text-[#090A0A] mt-1">{inv.name}</div>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#F4F4F4] flex items-center justify-center text-[#909090]">
                  <User size={15} />
                </div>
              </div>
              <div className="relative z-10 grid grid-cols-2 text-[10px]">
                <div>
                  <div className="text-[#737373]">Sisa saldo</div>
                  <div className="font-bold text-[#090A0A]">{inv.saldo}</div>
                </div>
                <div>
                  <div className="text-[#737373]">Tagihan bulan ini</div>
                  <div
                    className="font-bold"
                    style={{ color: inv.due ? "#090A0A" : "#009736" }}
                  >
                    {inv.amt}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: mjkn-home & scenario home variants (exact Figma Main-1.png with official SVG icons)
  const homeBanner =
    template === "mjkn-home-antrean"
      ? { msg: "Anda memiliki antrean aktif", action: "Lihat antrean", bg: "#0E64DF", Icon: Info }
      : template === "mjkn-home-iuran"
      ? { msg: "Anda memiliki tunggakan iuran", action: "Bayar sekarang", bg: "#F0A131", Icon: AlertTriangle }
      : template === "mjkn-home-jadwal"
      ? { msg: "Jadwal kunjungan Anda segera tiba", action: "Lihat jadwal", bg: "#0E64DF", Icon: Calendar }
      : { msg: "Anda memiliki rujukan aktif", action: "Buat antrean sekarang", bg: "#0E64DF", Icon: Info };
  const HomeBannerIcon = homeBanner.Icon;

  return (
    <div
      className="w-full h-full flex flex-col justify-between"
      style={{ background: "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)" }}
    >
      <div className="p-3.5 space-y-2.5 flex-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <img src="/mjkn-icons/mobile-jkn-logo.svg" alt="Mobile JKN" className="w-6 h-6 object-contain" />
            <span className="text-sm font-semibold text-[#090A0A]">Beranda</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#F4F4F4] text-[10px] font-semibold text-[#090A0A]">
            Bantuan ›
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#F4F4F4] border border-[#D6D6D6] flex items-center justify-center text-[11px] font-bold text-[#090A0A] relative">
              BR
              <BadgeCheck size={11} className="text-[#0E64DF] absolute -right-0.5 -bottom-0.5 bg-white rounded-full" />
            </div>
            <div>
              <div className="text-[10px] text-[#737373]">Selamat pagi</div>
              <div className="text-xs font-semibold text-[#090A0A]">Budi</div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="text-right">
              <div className="text-[9px] text-[#737373]">Poin Anda</div>
              <div className="text-[11px] font-bold text-[#090A0A]">
                9.999 <span className="font-normal text-[#737373]">poin</span>
              </div>
            </div>
            <div
              className="w-7 h-7 rounded-full p-[2px] flex items-center justify-center"
              style={{
                background:
                  "conic-gradient(#0E64DF 0deg 105deg, #009736 105deg 235deg, #D6D6D6 235deg 360deg)",
              }}
            >
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                <Coins size={12} className="text-[#F0A131]" />
              </div>
            </div>
            <ChevronRight size={12} className="text-[#737373]" />
          </div>
        </div>

        <div className="h-8 px-2.5 rounded-[10px] bg-white border border-[#D6D6D6] flex items-center justify-between text-[11px] text-[#909090]">
          <span>Apa yang Anda butuhkan?</span>
          <Search size={13} />
        </div>

        {/* InfoPadCard Carousel + 5 Pagination Dots (exact Figma Main-1.png) */}
        <div className="space-y-1.5">
          <div className="flex items-stretch gap-1.5 overflow-hidden">
            <div className="flex-1 min-w-0 p-2.5 rounded-[12px] bg-white border border-[#ADADAD] flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full text-white inline-flex items-center justify-center shrink-0"
                style={{ backgroundColor: homeBanner.bg }}
              >
                <HomeBannerIcon size={10} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] text-[#090A0A] truncate">{homeBanner.msg}</div>
                <div className="text-[11px] font-semibold text-[#0E64DF]">{homeBanner.action}</div>
              </div>
              <ChevronRight size={14} className="text-[#090A0A] shrink-0" />
            </div>
            <div className="w-3.5 rounded-l-[12px] border border-r-0 border-[#D6D6D6] bg-white shrink-0 flex items-center pl-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0E64DF] block" />
            </div>
          </div>
          <div className="flex items-center justify-center gap-1">
            {[0, 1, 2, 3, 4].map((d) => (
              <span
                key={d}
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: d === 0 ? "#0E64DF" : "#D6D6D6" }}
              />
            ))}
          </div>
        </div>

        {/* QuickAccessService with Official Full-Color Figma SVGs */}
        <div
          className="p-[2px] rounded-[14px]"
          style={{ background: "linear-gradient(90deg, #367EE4 0%, #2BC161 100%)" }}
        >
          <div className="px-2.5 py-1.5 flex items-center justify-between text-white">
            <span className="text-[11px] font-semibold">Menu Pilihan Anda</span>
            <span className="px-2 py-0.5 rounded-full bg-white text-[#0E64DF] text-[10px] font-semibold inline-flex items-center gap-1">
              <SlidersHorizontal size={10} /> Atur
            </span>
          </div>
          <div className="bg-white rounded-[12px] p-2.5 space-y-2">
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { label: "Antrean Faskes", svg: "/mjkn-icons/antrean-faskes.svg" },
                { label: "Info Riwayat Pelayanan", svg: "/mjkn-icons/riwayat-pelayanan.svg" },
                { label: "Info Iuran", svg: "/mjkn-icons/info-iuran.svg", badge: "Baru" },
                { label: "Ubah Data", svg: "/mjkn-icons/ubah-data.svg" },
                { label: "Tambah Peserta", svg: "/mjkn-icons/tambah-peserta.svg", badge: "Baru" },
                { label: "Info Peserta", svg: "/mjkn-icons/info-peserta.svg" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-0.5">
                  <div className="w-9 h-9 flex items-center justify-center relative">
                    <img src={s.svg} alt={s.label} className="w-9 h-9 object-contain" />
                    {s.badge && (
                      <span className="absolute -top-0.5 -right-2 px-1 rounded-full bg-[#FDEDED] text-[#E60400] text-[8px] font-bold">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-[#090A0A] font-medium leading-tight line-clamp-2">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-px bg-[#D6D6D6]" />
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-semibold text-[#090A0A]">
                <span>Aktivitas Anda</span>
                <ChevronRight size={12} />
              </div>
              <div className="grid grid-cols-3 text-left text-[10px]">
                <div>
                  <div className="text-[#737373] flex items-center gap-0.5 text-[9px]">
                    Kalori <Flame size={9} className="text-[#F0A131]" />
                  </div>
                  <div className="font-bold text-[#090A0A]">480</div>
                </div>
                <div>
                  <div className="text-[#737373] flex items-center gap-0.5 text-[9px]">
                    Langkah <Footprints size={9} className="text-[#009736]" />
                  </div>
                  <div className="font-bold text-[#090A0A]">4.160</div>
                </div>
                <div>
                  <div className="text-[#737373] flex items-center gap-0.5 text-[9px] truncate">
                    Detak Jantung <Heart size={9} className="text-[#E60400]" />
                  </div>
                  <div className="font-bold text-[#090A0A]">
                    80 <span className="font-normal text-[#737373] text-[9px]">bpm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-xs font-bold text-[#090A0A] pt-0.5">Media dan Informasi</div>
      </div>

      {/* Bottom Menu */}
      <div className="px-3 py-1.5 bg-white border-t border-[#D6D6D6] flex items-center justify-between text-[9px] text-[#737373]">
        <div className="flex flex-col items-center text-[#0E64DF] font-semibold">
          <Home size={15} />
          <span>Beranda</span>
        </div>
        <div className="flex flex-col items-center">
          <LayoutGrid size={15} />
          <span>Layanan</span>
        </div>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white"
          style={{ background: "linear-gradient(180deg, #367EE4 0%, #0C53BA 100%)" }}
        >
          <CreditCard size={14} />
        </div>
        <div className="flex flex-col items-center relative">
          <div className="relative">
            <Bell size={15} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#E60400] absolute -top-0.5 -right-0.5" />
          </div>
          <span>Notifikasi</span>
        </div>
        <div className="flex flex-col items-center">
          <User size={15} />
          <span>Profil</span>
        </div>
      </div>
    </div>
  );
}
