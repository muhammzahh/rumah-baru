import { Utensils, Sofa, Home, PenTool } from "lucide-react";
import { FadeUp } from "./FadeUp";

export default function Services() {
  const services = [
    {
      icon: Utensils,
      title: "Renovasi Dapur",
      desc: "Desain fungsional, material anti-lembap, dan penyimpanan maksimal untuk dapur impian Anda.",
    },
    {
      icon: Sofa,
      title: "Kamar & Ruang Keluarga",
      desc: "Custom furniture built-in yang pas dengan ukuran ruangan, membuat ruang terasa lebih luas.",
    },
    {
      icon: Home,
      title: "Renovasi Total Rumah",
      desc: "Dari struktur hingga finishing akhir. Dikerjakan oleh tim in-house yang berpengalaman.",
    },
    {
      icon: PenTool,
      title: "Desain Interior",
      desc: "3D render realistis sebelum eksekusi — lihat hasilnya dulu, baru kita mulai pembangunan.",
    },
  ];

  return (
    <section id="layanan" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-4">
        
        {/* Header Section */}
        <FadeUp>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
              Layanan Kami
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Pilih kebutuhanmu — kami bantu dari proses estimasi hingga serah terima kunci.
            </p>
          </div>
        </FadeUp>

        {/* Grid Layanan */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <FadeUp key={service.title} delay={index * 0.1}>
                <div className="group relative flex h-full flex-col rounded-3xl border border-neutral-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-brand/20">
                  
                  {/* Ikon */}
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-sand text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-8 w-8" strokeWidth={1.5} />
                  </div>

                  {/* Teks */}
                  <h3 className="font-display text-xl font-bold text-neutral-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {service.desc}
                  </p>

                </div>
              </FadeUp>
            );
          })}
        </div>

      </div>
    </section>
  );
}