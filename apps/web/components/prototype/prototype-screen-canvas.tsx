"use client";

import React from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Bell,
  CheckCircle2,
  ChevronRight,
  Coins,
  CreditCard,
  Home,
  Info,
  LayoutGrid,
  MapPin,
  Receipt,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Ticket,
  User,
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
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Rujukan Aktif</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-4">
          <div className="p-4 rounded-[16px] border border-[#D6D6D6] space-y-2.5">
            <div className="text-sm font-semibold text-[#090A0A]">Budiarto Ramdhani (Anda)</div>
            <div>
              <div className="text-[10px] text-[#909090]">Faskes Tujuan</div>
              <div className="text-xs font-semibold text-[#090A0A]">RS Fatmawati</div>
            </div>
            <div>
              <div className="text-[10px] text-[#909090]">Jenis Rujukan</div>
              <div className="text-xs font-semibold text-[#090A0A]">Rujukan FKRTL</div>
            </div>
            <div>
              <div className="text-[10px] text-[#909090]">Berlaku Sampai</div>
              <div className="text-xs font-semibold text-[#090A0A]">30 Desember 2026</div>
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Buat antrean
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-create-queue") {
    return (
      <div className="w-full h-full flex flex-col justify-between bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Buat Antrean</span>
          <span className="px-2 py-0.5 rounded-full border border-[#ADADAD] text-[10px] font-semibold text-[#090A0A]">
            1 dari 2
          </span>
        </div>
        <div className="flex-1 p-4 space-y-3">
          {[
            ["Faskes Tujuan", "RS Fatmawati"],
            ["Poli Tujuan", "Poli Penyakit Dalam"],
            ["Tanggal Kunjungan", "26 November 2026"],
          ].map(([l, v]) => (
            <div key={l} className="space-y-1">
              <div className="text-[11px] text-[#090A0A]">{l}</div>
              <div className="px-3 py-2 rounded-[10px] border border-[#D6D6D6] text-xs text-[#090A0A]">
                {v}
              </div>
            </div>
          ))}
          <div className="p-2.5 rounded-[12px] border border-[#D6D6D6] flex items-center gap-2 text-[11px] text-[#090A0A]">
            <Info size={14} className="text-[#0E64DF] shrink-0" />
            <span>Harap datang 60 menit lebih awal.</span>
          </div>
        </div>
        <div className="p-4">
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Buat antrean
          </div>
        </div>
      </div>
    );
  }

  if (template === "mjkn-ticket") {
    return (
      <div className="w-full h-full flex flex-col bg-white">
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Antrean Faskes</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-3.5">
          <div className="p-3.5 rounded-[16px] border border-[#D6D6D6] space-y-2.5 text-center">
            <div className="text-[11px] text-[#737373]">Nomor Antrean Fasilitas Kesehatan</div>
            <div className="text-4xl font-bold text-[#0E64DF]">A-23</div>
            <div className="grid grid-cols-2 text-xs">
              <div>
                <div className="text-[10px] text-[#737373]">Sedang dilayani</div>
                <div className="font-semibold text-[#090A0A]">A-21</div>
              </div>
              <div>
                <div className="text-[10px] text-[#737373]">Antrean tersisa</div>
                <div className="font-semibold text-[#090A0A]">2</div>
              </div>
            </div>
            <div className="p-2 rounded-[10px] bg-[#F4F4F4] text-xs">
              <div className="text-[10px] text-[#737373]">Estimasi waktu tunggu</div>
              <div className="font-semibold text-[#090A0A]">02 Jam 45 Mnt</div>
            </div>
            <div className="py-2 rounded-[10px] border border-[#0E64DF] text-[#0E64DF] text-xs font-semibold flex items-center justify-center gap-1">
              <RefreshCw size={13} /> Muat ulang
            </div>
            <div className="p-2.5 rounded-[10px] bg-[#F4F4F4] space-y-2">
              <div className="flex justify-between text-[11px]">
                <span className="text-[#737373]">Status Check-In</span>
                <span className="font-semibold text-[#090A0A]">Belum check-in</span>
              </div>
              <div className="py-2 rounded-[10px] bg-[#0E64DF] text-white text-xs font-semibold">
                Check-in sekarang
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
        <div className="h-11 px-3 border-b border-[#D6D6D6] flex items-center justify-between">
          <ArrowLeft size={17} className="text-[#090A0A]" />
          <span className="text-xs font-semibold text-[#090A0A]">Info Iuran</span>
          <span className="w-5" />
        </div>
        <div className="flex-1 p-3.5 space-y-2.5">
          {[
            { name: "Budiarto Ramdhani (Anda)", amt: "Rp 42.000", due: true },
            { name: "Siti Ramdhani", amt: "Rp 42.000", due: true },
            { name: "Dina Ramdhani", amt: "Rp 0", due: false },
          ].map((inv) => (
            <div key={inv.name} className="p-3 rounded-[14px] border border-[#D6D6D6] space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#090A0A]">{inv.name}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#D6D6D6] text-[10px] font-semibold">
                  {inv.due ? (
                    <AlertTriangle size={11} className="text-[#E60400]" />
                  ) : (
                    <CheckCircle2 size={11} className="text-[#009736]" />
                  )}
                  {inv.due ? "Menunggak" : "Lunas"}
                </span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <div className="text-[10px] text-[#909090]">Total tagihan</div>
                  <div className="text-xs font-semibold text-[#090A0A]">{inv.amt}</div>
                </div>
                <span className="text-[11px] font-semibold text-[#0E64DF]">Detail ›</span>
              </div>
            </div>
          ))}
        </div>
        <div className="p-3.5">
          <div className="w-full py-2.5 rounded-[10px] bg-[#0E64DF] text-white text-center text-xs font-semibold">
            Bayar sekarang
          </div>
        </div>
      </div>
    );
  }

  // Default: mjkn-home
  return (
    <div
      className="w-full h-full flex flex-col justify-between"
      style={{ background: "linear-gradient(180deg, #F2F9FF 0%, #FFFFFF 45%)" }}
    >
      <div className="p-3.5 space-y-2.5 flex-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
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
          <div className="flex items-center gap-1">
            <div className="text-right">
              <div className="text-[9px] text-[#737373]">Poin Anda</div>
              <div className="text-[11px] font-semibold text-[#090A0A]">9.999 poin</div>
            </div>
            <Coins size={16} className="text-[#F0A131]" />
          </div>
        </div>

        <div className="h-8 px-2.5 rounded-[10px] bg-white border border-[#D6D6D6] flex items-center justify-between text-[11px] text-[#909090]">
          <span>Apa yang Anda butuhkan?</span>
          <Search size={13} />
        </div>

        {/* Banner Rujukan */}
        <div className="p-2.5 rounded-[12px] bg-white border border-[#ADADAD] flex items-center gap-2">
          <Info size={16} className="text-[#0E64DF] shrink-0" />
          <div className="flex-1">
            <div className="text-[10px] text-[#090A0A]">Anda memiliki rujukan aktif</div>
            <div className="text-[11px] font-semibold text-[#0E64DF]">Buat antrean sekarang</div>
          </div>
          <ChevronRight size={15} className="text-[#090A0A]" />
        </div>

        {/* QuickAccessService */}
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
                { label: "Antrean Faskes", icon: Ticket },
                { label: "Riwayat", icon: Info },
                { label: "Info Iuran", icon: Receipt, badge: "Baru" },
                { label: "Ubah Data", icon: User },
                { label: "Tambah Peserta", icon: User, badge: "Baru" },
                { label: "Info Peserta", icon: Info },
              ].map((s) => {
                const Ico = s.icon;
                return (
                  <div key={s.label} className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-lg bg-[#F3F8FF] text-[#0E64DF] flex items-center justify-center relative">
                      <Ico size={15} />
                      {s.badge && (
                        <span className="absolute -top-1 -right-2 px-1 rounded-full bg-[#FDEDED] text-[#E60400] text-[8px] font-bold">
                          {s.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-[#090A0A] leading-tight line-clamp-1">
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="h-px bg-[#D6D6D6]" />
            <div className="grid grid-cols-3 text-center text-[10px]">
              <div>
                <div className="text-[#737373]">Kalori</div>
                <div className="font-bold text-[#090A0A]">480</div>
              </div>
              <div>
                <div className="text-[#737373]">Langkah</div>
                <div className="font-bold text-[#090A0A]">4.160</div>
              </div>
              <div>
                <div className="text-[#737373]">Jantung</div>
                <div className="font-bold text-[#090A0A]">80 bpm</div>
              </div>
            </div>
          </div>
        </div>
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
        <div className="flex flex-col items-center">
          <Bell size={15} />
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
