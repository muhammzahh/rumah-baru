import { ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Konsultasi Gratis",
      desc: "Chat WhatsApp atau onsite — ceritakan kebutuhanmu.",
    },
    {
      num: "02",
      title: "Survey & Estimasi",
      desc: "Kami ukur dan beri estimasi biaya tertulis dalam 2–3 hari.",
    },
    {
      num: "03",
      title: "Desain & Kontrak",
      desc: "3D render + RAB. Setuju, baru tanda tangan kontrak.",
    },
    {
      num: "04",
      title: "Eksekusi & Serah Terima",
      desc: "Update mingguan via WhatsApp sampai kunci diserahkan.",
    },
  ];

  return (
    // id="proses" dan scroll-mt-24 ditambahkan di sini
    <section id="proses" className="scroll-mt-24 bg-sand py-24">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header Section */}
        <div className="mb-12">
          <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
            Proses Kerja
          </h2>
          <p className="mt-2 text-neutral-600">
            Alur yang jelas dan transparan dari awal hingga kunci diserahkan.
          </p>
        </div>

        {/* Grid Process */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          
          {/* Garis Penghubung Horizontal (Hanya muncul di Desktop) */}
          <div className="absolute left-[10%] right-[10%] top-[40px] hidden h-[2px] bg-neutral-300 lg:block" />

          {steps.map((step, index) => (
            <div
              key={step.num}
              className="group relative flex flex-col rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-brand/30 border border-transparent"
            >
              {/* Angka & Lingkaran */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand/10 text-xl font-bold text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  {step.num}
                </div>
                
                {/* Panah (Kecuali untuk step terakhir) */}
                {index !== steps.length - 1 && (
                  <ArrowRight className="h-5 w-5 text-neutral-300 lg:hidden" />
                )}
              </div>

              {/* Konten Teks */}
              <h3 className="mb-3 font-display text-lg font-bold text-neutral-900">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                {step.desc}
              </p>
            </div>
          ))}
          
        </div>
      </div>
    </section>
  );
}