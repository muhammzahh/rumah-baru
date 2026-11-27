import { CheckCircle2 } from "lucide-react";
import { FadeUp } from "./FadeUp";

const points = [
  "Estimasi biaya tertulis di awal — tidak ada biaya kejutan.",
  "Timeline jelas & update mingguan via WhatsApp.",
  "Tim in-house, bukan tukang lepas.",
  "Material bergaransi resmi.",
  "Garansi pengerjaan 1 tahun.",
];

export default function WhyUs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <FadeUp>
          <h2 className="font-display text-3xl font-bold">
            Kenapa RumahBaru Studio?
          </h2>
        </FadeUp>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {points.map((p, i) => (
            <FadeUp key={p} delay={i * 0.08}>
              <li className="flex items-start gap-3 rounded-xl bg-sand p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <span className="text-sm leading-relaxed">{p}</span>
              </li>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}