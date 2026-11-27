import { MapPin, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { FadeUp } from "./FadeUp";

export default function CoverageMap() {
  const embedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.address
  )}&output=embed`;
  
  const mapsLink = `https://maps.google.com/?q=${encodeURIComponent(
    site.address
  )}`;

  return (
    <section id="kontak" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        
        {/* Header Section */}
        <FadeUp>
          <div className="mb-10 text-center lg:text-left">
            <h2 className="font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
              Area Layanan
            </h2>
            <p className="mt-3 text-neutral-600">
              Melayani Jabodetabek & Bandung. Workshop kami berlokasi di Jakarta Selatan.
            </p>
          </div>
        </FadeUp>

        {/* Map Container */}
        <FadeUp delay={0.1}>
          <div className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-xl">
            
            {/* Iframe Google Maps (Grayscale effect saat tidak di-hover) */}
            <iframe
              src={embedSrc}
              width="100%"
              height="500"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              title={`Lokasi ${site.name}`}
              className="h-[400px] w-full object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 sm:h-[500px]"
            />

            {/* Overlay Info Card (Melayang di atas peta) */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md">
              <div className="rounded-2xl border border-white/40 bg-white/90 p-6 shadow-2xl backdrop-blur-xl">
                
                <h3 className="font-display text-xl font-bold text-neutral-900">
                  Workshop Kami
                </h3>
                
                <div className="mt-5 space-y-4">
                  {/* Alamat */}
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-brand/10 p-2 text-brand">
                      <MapPin className="h-5 w-5 shrink-0" />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">{site.name}</p>
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {site.address}
                      </p>
                    </div>
                  </div>

                  {/* Jam Operasional */}
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-brand/10 p-2 text-brand">
                      <Clock className="h-5 w-5 shrink-0" />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">Jam Operasional</p>
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {site.operationalHours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tombol Maps */}
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-brand px-5 py-3 font-semibold text-white transition-all hover:bg-brand-dark hover:shadow-lg"
                >
                  Buka di Google Maps
                </a>

              </div>
            </div>
            
          </div>
        </FadeUp>

      </div>
    </section>
  );
}