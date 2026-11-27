import type { Metadata } from "next";
import { inter, jakarta } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "RumahBaru Studio — Renovasi Rumah Tanpa Drama",
  description:
    "Konsultan desain + kontraktor renovasi rumah. Estimasi transparan, garansi 1 tahun. Melayani Jabodetabek & Bandung.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-neutral-50 text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}