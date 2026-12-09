export function Footer() {
  return (
    <footer className="bg-[#532D16] text-white py-10 mt-16 border-t border-[#C9A961]/30">
      <div className="max-w-7xl mx-auto px-4">
        {/* Social proof - Cullen pattern */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-10 pb-10 border-b border-white/10">
          <div>
            <p className="font-merriweather text-2xl font-bold text-[#C9A961]">★★★★★</p>
            <p className="font-montserrat text-sm mt-1">4.9/5 — centenas de clientes satisfeitos</p>
          </div>
          <div>
            <p className="font-merriweather text-2xl font-bold text-[#C9A961]">Garantia</p>
            <p className="font-montserrat text-sm mt-1">Assistência técnica até 10 anos em peças selecionadas</p>
          </div>
          <div>
            <p className="font-merriweather text-2xl font-bold text-[#C9A961]">Entrega</p>
            <p className="font-montserrat text-sm mt-1">Envio em Luanda e atendimento personalizado</p>
          </div>
        </div>
        <div className="text-center">
          <p className="font-merriweather font-bold text-lg">Império das Joias</p>
          <p className="font-montserrat text-sm text-gray-300 mt-1">Rua 8 · Contacto: 945 895 802</p>
          <p className="font-montserrat text-xs text-gray-400 mt-2">© 2026 Império das Joias. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}