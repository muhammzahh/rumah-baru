import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      {/* 1. GAMBAR SEBAGAI LATAR BELAKANG */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/rumah.png"
          alt="Renovasi Rumah Modern"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Overlay Gelap agar tulisan terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      </div>

      {/* 2. KONTEN TEKS DI ATAS GAMBAR */}
      <div className="mx-auto w-full max-w-6xl px-4 py-20 lg:py-32">
        <div className="max-w-2xl">
          
          {/* Badge Tanpa Background & Tanpa Ikon */}
          <div className="inline-flex items-center text-sm font-medium text-white drop-shadow-md">
            <span>120+ proyek selesai · Garansi 1 tahun</span>
          </div>
          
          {/* Judul Utama */}
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl drop-shadow-sm">
            Renovasi rumah impian, tanpa khawatir biaya membengkak.
          </h1>
          
          {/* Sub-judul */}
          <p className="mt-6 text-lg leading-relaxed text-neutral-200 sm:text-xl drop-shadow-sm">
            Konsultan desain + kontraktor dalam satu tim. Estimasi transparan, timeline jelas, dan update mingguan via WhatsApp.
          </p>
          
          {/* Tombol-tombol */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            
            {/* Tombol WA */}
            <a
              href="https://wa.me/6281234567890" // Ganti dengan nomor WA kamu
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white transition hover:bg-green-700"
            >
              <FaWhatsapp className="h-6 w-6" />
              Chat WhatsApp
            </a>
            
            {/* Tombol Portofolio */}
            <a
              href="#portofolio"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Lihat Portofolio
              <ArrowRight className="h-5 w-5" />
            </a>
            
          </div>
        </div>
      </div>
    </section>
  );
}