"use client";

import { useState, useEffect } from "react";
import { site } from "@/lib/site";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    // Trik setTimeout untuk menghindari error React 19: "synchronous setState in effect"
    const timer = setTimeout(() => {
      setCurrentYear(new Date().getFullYear());
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          
          {/* Kolom 1: Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-brand">
              {site.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Konsultan desain & kontraktor renovasi terpercaya. Mengutamakan kualitas, transparansi biaya, dan ketepatan waktu.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="rounded-full bg-neutral-100 p-2 text-neutral-600 transition hover:bg-brand hover:text-white">
                <FaInstagram className="h-5 w-5" />
              </a>
              <a href="https://wa.me/6281234567890" className="rounded-full bg-neutral-100 p-2 text-neutral-600 transition hover:bg-green-600 hover:text-white">
                <FaWhatsapp className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div>
            <h4 className="font-semibold text-neutral-900">Navigasi</h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-600">
              <li><a href="#layanan" className="hover:text-brand transition">Layanan Kami</a></li>
              <li><a href="#portofolio" className="hover:text-brand transition">Portofolio</a></li>
              <li><a href="#proses" className="hover:text-brand transition">Proses Kerja</a></li>
              <li><a href="#testimoni" className="hover:text-brand transition">Testimoni Klien</a></li>
            </ul>
          </div>

          {/* Kolom 3: Kontak */}
          <div>
            <h4 className="font-semibold text-neutral-900">Hubungi Kami</h4>
            <ul className="mt-4 space-y-4 text-sm text-neutral-600">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-brand" />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-brand" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-brand" />
                <span>halo@rumahbaru.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Garis Pemisah & Copyright */}
        <div className="mt-12 border-t border-neutral-200 pt-8 flex flex-col items-center justify-between gap-4 sm:flex-row text-sm text-neutral-500">
          {/* Menggunakan 2025 sebagai fallback statis agar Next.js tidak protes */}
          <p>© {currentYear || 2025} {site.name}. Semua hak dilindungi.</p>
          <p className="flex items-center gap-2">
            <span>Jam Operasional:</span>
            <span className="font-medium text-neutral-700">{site.operationalHours}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}