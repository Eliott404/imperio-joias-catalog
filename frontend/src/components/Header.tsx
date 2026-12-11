"use client";

import { useSelection } from "@/lib/selection";
import { STORE_NAME, whatsappLink } from "@/lib/config";

export function Header() {
  const { selected } = useSelection();
  const total = selected.length;

  return (
    <header className="bg-[#532D16] text-white py-4 sticky top-0 z-50 border-b border-[#C9A961]/30">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <h1 className="font-merriweather font-bold text-xl tracking-wide">{STORE_NAME}</h1>
        <nav className="hidden md:flex items-center gap-6 font-montserrat text-sm">
          <a href="/" className="hover:text-[#C9A961] transition">Início</a>
          <a href="/list" className="hover:text-[#C9A961] transition">Catálogo</a>
          <a href="/selecao" className="hover:text-[#C9A961] transition">Seleção ({total})</a>
        </nav>
        <a
          href={whatsappLink("Olá! Gostaria de saber mais sobre as joias.")}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#C9A961] text-[#532D16] font-montserrat font-medium px-4 py-2 rounded hover:bg-[#B8934D] transition"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
