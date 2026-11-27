"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { site, waLink } from "@/lib/site";

const links = [
  { href: "#layanan", label: "Layanan" },
  { href: "#portofolio", label: "Portofolio" },
  { href: "#proses", label: "Proses" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a href="#" className="font-display text-lg font-bold text-brand">
          {site.name}
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-brand transition">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={waLink("Halo, saya mau konsultasi gratis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-brand px-4 py-2 text-white transition hover:bg-brand-dark"
            >
              Konsultasi Gratis
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t bg-white px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-3 pt-3 text-sm font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={waLink("Halo, saya mau konsultasi gratis.")}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl bg-brand px-4 py-2 text-center text-white"
              >
                Konsultasi Gratis
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}