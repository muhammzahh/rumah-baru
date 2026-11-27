import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/6281234567890" // Ganti dengan nomor WA kamu
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-green-600 px-5 py-4 font-bold text-white shadow-2xl transition-all hover:scale-105 hover:bg-green-700"
      aria-label="Chat via WhatsApp"
    >
      <FaWhatsapp className="h-6 w-6" />
      <span>Chat Kami</span>
    </a>
  );
}