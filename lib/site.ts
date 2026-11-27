export const site = {
  name: "RumahBaru Studio",
  tagline: "Renovasi & Interior Rumah Tanpa Drama",
  waNumber: "6281234567890", // ganti tanpa + dan spasi
  waDefaultMessage: "Halo, saya mau konsultasi renovasi rumah.",
  address: "Jl. Contoh No. 1, Jakarta Selatan",
  mapsQuery: "Jl.+Contoh+No.+1+Jakarta+Selatan",
  email: "hello@rumahbarustudio.com",
  operationalHours: "Senin–Sabtu, 09.00–18.00 WIB",
};

export const waLink = (message: string = site.waDefaultMessage) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(message)}`;