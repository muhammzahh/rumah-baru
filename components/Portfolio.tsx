"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

function BeforeAfterSlider({ title, beforeImage, afterImage }: { title: string; beforeImage: string; afterImage: string; }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleDrag = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold text-neutral-800">
          {title}
        </h3>
      </div>
      
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-xl select-none sm:aspect-[16/9]">
        <Image
          src={afterImage}
          alt={`Setelah ${title}`}
          fill
          className="object-cover"
        />

        <div
          className="absolute inset-0 z-10"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <Image
            src={beforeImage}
            alt={`Sebelum ${title}`}
            fill
            className="object-cover"
          />
          <div className="absolute left-4 top-4 rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
            Sebelum
          </div>
        </div>

        <div className="absolute right-4 top-4 z-0 rounded-full bg-brand/90 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
          Sesudah
        </div>

        <div
          className="absolute inset-y-0 z-20 w-1 bg-white cursor-ew-resize"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl">
            <MoveHorizontal className="h-6 w-6 text-brand" />
          </div>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={handleDrag}
          className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
          aria-label={`Geser perbandingan ${title}`}
        />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Renovasi Fasad Rumah",
      before: "/images/rumah-before.png",
      after: "/images/rumah-modern.png",
    },
    {
      id: 2,
      title: "Renovasi Dapur Minimalis",
      before: "/images/dapur-before.png",
      after: "/images/dapur after.png", 
    },
  ];

  return (
    <section id="portofolio" className="bg-neutral-50 py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-16 text-center">
          <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
            Portofolio Kami
          </h2>
          <p className="mt-3 text-neutral-600">
            Geser pada gambar untuk melihat perubahan sebelum & sesudah renovasi.
          </p>
        </div>

        <div className="flex flex-col gap-20">
          {projects.map((project) => (
            <BeforeAfterSlider
              key={project.id}
              title={project.title}
              beforeImage={project.before}
              afterImage={project.after}
            />
          ))}
        </div>
      </div>
    </section>
  );
}