"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Berapa lama renovasi dapur?", a: "Rata-rata 3–5 minggu tergantung luas dan tingkat kerumitan." },
  { q: "Apakah bisa cicil / bertahap?", a: "Bisa. Pembayaran mengikuti termin progres pekerjaan." },
  { q: "Bagaimana sistem pembayaran?", a: "DP 30%, termin 40%, pelunasan 30% setelah serah terima." },
  { q: "Apakah material disediakan?", a: "Ya, kami sediakan material bergaransi. Klien juga bisa supply sendiri." },
  { q: "Garansi apa yang diberikan?", a: "Garansi pengerjaan 1 tahun untuk struktur dan finishing." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
            Pertanyaan Umum
          </h2>
          <p className="mt-3 text-neutral-600">
            Hal-hal yang sering ditanyakan klien sebelum memulai renovasi.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition-colors hover:border-brand/30"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="font-semibold text-neutral-900">{f.q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0 rounded-full bg-neutral-100 p-2"
                >
                  <ChevronDown className="h-5 w-5 text-neutral-600" />
                </motion.span>
              </button>
              
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 pt-0 text-neutral-600 leading-relaxed">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}