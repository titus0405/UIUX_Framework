"use client";

import { useState } from "react";
import { BookOpen, CheckCircle2, XCircle, FileText, Check, Copy, Download } from "lucide-react";

export function BpjsUxWriting() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyGlossary = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const glossaryItems = [
    {
      baku: "Peserta",
      tidakDisarankan: "Pasien, Member, Nasabah",
      konteks: "Individu yang terdaftar dalam program Jaminan Kesehatan Nasional (JKN).",
    },
    {
      baku: "Fasilitas Kesehatan (Faskes)",
      tidakDisarankan: "Provider, Klinik Saja, RS Mitra",
      konteks: "Fasilitas pelayanan kesehatan yang bekerjasama dengan BPJS Kesehatan (FKTP / FKRTL).",
    },
    {
      baku: "Klaim",
      tidakDisarankan: "Reimbursement, Tagihan, Billing",
      konteks: "Permintaan pembayaran biaya pelayanan kesehatan oleh faskes kepada BPJS Kesehatan.",
    },
    {
      baku: "Iuran",
      tidakDisarankan: "Premi, Biaya Bulanan, Tarik Biaya",
      konteks: "Sejumlah uang yang dibayarkan secara teratur oleh peserta, pemberi kerja, atau pemerintah.",
    },
    {
      baku: "Jaminan Kesehatan Nasional (JKN)",
      tidakDisarankan: "Asuransi BPJS, Proteksi Kesehatan",
      konteks: "Program jaminan sosial kesehatan yang diselenggarakan oleh BPJS Kesehatan.",
    },
    {
      baku: "Rujukan",
      tidakDisarankan: "Transfer, Rekomendasi Dokter",
      konteks: "Pelimpahan wewenang dan tanggung jawab pelayanan kesehatan secara timbal balik.",
    },
  ];

  const microcopyItems = [
    {
      komponen: "Button Masuk",
      baku: "Masuk ke Akun",
      penjelasan: "Jelas, tidak menggunakan istilah asing 'Login' atau 'Sign In'.",
    },
    {
      komponen: "Pesan Galat Form",
      baku: "Nomor NIK harus terdiri dari 16 digit angka.",
      penjelasan: "Memberikan instruksi perbaikan yang spesifik tanpa menyalahkan pengguna.",
    },
    {
      komponen: "Pesan Berhasil",
      baku: "Pengajuan klaim berhasil dikirim dan sedang diverifikasi.",
      penjelasan: "Nada positif dan meyakinkan langkah berikutnya.",
    },
    {
      komponen: "Konfirmasi Hapus",
      baku: "Hapus draft klaim ini secara permanen?",
      penjelasan: "Eksplisit dan menghindari tombol ambigu seperti 'OK'.",
    },
  ];

  return (
    <section id="ux-writing" className="scroll-mt-24 space-y-8" aria-label="UX Writing & Glosarium JKN">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#009b4d] uppercase tracking-widest mb-2">
            <img src="/BPJS_Kesehatan.svg" alt="BPJS" className="w-4 h-4 object-contain" />
            <span>Spesifikasi PRD §6 • Standar EYD V & KBBI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#003366] tracking-tight">
            Pedoman UX Writing & Glosarium Resmi JKN
          </h2>
          <p className="text-slate-600 mt-2 text-base sm:text-lg max-w-2xl leading-relaxed">
            Standar kebahasaan resmi untuk antarmuka web BPJS Kesehatan guna menjamin konsistensi penulisan, nada suara korporat yang inklusif, dan kepatuhan istilah baku.
          </p>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <a
            href="/microcopy.json"
            download="bpjs-microcopy.json"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-[#003366] border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-[#009b4d] transition"
          >
            <Download size={14} className="text-[#009b4d]" />
            <span>Pustaka JSON</span>
          </a>
          <a
            href="/microcopy.csv"
            download="bpjs-microcopy.csv"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-[#003366] border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-[#0078c8] transition"
          >
            <Download size={14} className="text-[#0078c8]" />
            <span>Pustaka CSV</span>
          </a>
        </div>
      </div>

      {/* Two Columns: Glosarium Table & Microcopy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Glosarium Istilah */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="text-lg font-bold text-[#003366] flex items-center gap-2">
              <CheckCircle2 size={18} className="text-[#009b4d]" />
              <span>Glosarium Istilah Baku JKN</span>
            </h3>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#009b4d] border border-emerald-200">
              Wajib Dipatuhi
            </span>
          </div>

          <div className="space-y-3">
            {glossaryItems.map((g, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-1.5 hover:border-emerald-300 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#009b4d] text-sm">{g.baku}</span>
                  <button
                    onClick={() => copyGlossary(g.baku, `g-${i}`)}
                    className="text-slate-400 hover:text-[#003366] transition"
                    title="Salin Istilah Baku"
                  >
                    {copiedKey === `g-${i}` ? <Check size={14} className="text-[#009b4d]" /> : <Copy size={14} />}
                  </button>
                </div>
                <div className="text-xs text-rose-700 flex items-center gap-1.5">
                  <XCircle size={13} className="text-rose-500" />
                  <span>Hindari: <del>{g.tidakDisarankan}</del></span>
                </div>
                <p className="text-[11px] text-slate-600">{g.konteks}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Microcopy & Voice Tone */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-200/90 shadow-md space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <h3 className="text-lg font-bold text-[#003366] flex items-center gap-2">
              <FileText size={18} className="text-[#0078c8]" />
              <span>Kaidah Microcopy & Voice & Tone</span>
            </h3>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
              EYD V & KBBI
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
            <h4 className="text-xs font-bold uppercase text-[#003366]">Prinsip Nada Suara (Voice & Tone)</h4>
            <ul className="text-xs text-slate-700 space-y-1 list-disc list-inside leading-relaxed">
              <li><strong>Lugas & Jelas:</strong> Hindari istilah birokratis yang berbelit-belit.</li>
              <li><strong>Meyakinkan & Empati:</strong> Membantu pengguna saat terjadi kendala administratif.</li>
              <li><strong>Inklusif:</strong> Dapat dipahami oleh seluruh lapisan masyarakat Indonesia.</li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            {microcopyItems.map((m, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-1 hover:border-blue-300 transition"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{m.komponen}</span>
                  <span className="font-mono text-[#009b4d] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                    "{m.baku}"
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">{m.penjelasan}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
