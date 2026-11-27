/* eslint-disable react/no-unescaped-entities */
import { Star } from "lucide-react";
import { FadeUp } from "./FadeUp";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Ibu Rina",
      location: "Bintaro",
      text: "Biaya sesuai estimasi awal. Tidak ada tambahan aneh-aneh di tengah proyek.",
      initial: "R",
    },
    {
      id: 2,
      name: "Pak Dimas",
      location: "Depok",
      text: "Selesai 2 minggu lebih cepat dari jadwal. Update tiap minggu jelas via WA.",
      initial: "D",
    },
    {
      id: 3,
      name: "Ibu Sari",
      location: "Bandung",
      text: "Rapi, bersih, tukangnya sopan. Hasil dapurnya persis seperti 3D render.",
      initial: "S",
    },
  ];

  return (
    // id="testimoni" dan scroll-mt-24 ditambahkan di sini
    <section id="testimoni" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-6xl px-4">
        
        {/* Header Section */}
        <FadeUp>
          <div className="mb-12">
            <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
              Kata Klien
            </h2>
            <p className="mt-2 text-neutral-600">
              Cerita nyata dari mereka yang sudah mempercayakan renovasinya kepada kami.
            </p>
          </div>
        </FadeUp>

        {/* Grid Testimoni */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <FadeUp key={item.id} delay={index * 0.1}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-neutral-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-brand/20">
                
                <div>
                  {/* Bintang 5 */}
                  <div className="flex gap-1 text-brand">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  
                  {/* Teks Testimoni */}
                  <p className="mt-6 text-neutral-700 leading-relaxed">
                    "{item.text}"
                  </p>
                </div>

                {/* Profil Klien */}
                <div className="mt-8 flex items-center gap-4 border-t border-neutral-100 pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand font-display text-lg font-bold text-brand">
                    {item.initial}
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">{item.name}</p>
                    <p className="text-sm text-neutral-500">{item.location}</p>
                  </div>
                </div>

              </div>
            </FadeUp>
          ))}
        </div>
        
      </div>
    </section>
  );
}