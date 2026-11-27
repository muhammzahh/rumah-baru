import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-brand py-24 px-4">
      {/* Ornamen Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-50" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-black/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-bold text-white sm:text-5xl leading-tight">
          Siap Mewujudkan Rumah Impian Anda?
        </h2>
        <p className="mt-6 text-lg text-white/80 sm:text-xl max-w-2xl mx-auto">
          Konsultasikan kebutuhan renovasi Anda sekarang. Tim kami siap memberikan estimasi transparan tanpa biaya tersembunyi.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-brand transition-all hover:bg-neutral-50 hover:shadow-xl hover:scale-105"
          >
            Mulai Konsultasi Gratis
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}