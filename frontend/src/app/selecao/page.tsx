"use client";

import { useSelection } from "@/lib/selection";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function SelectionPage() {
  const { selected, toggle, clear } = useSelection();

  const total = selected.reduce((sum, p) => sum + Number(p.price_Kz || 0), 0);

  return (
    <main className="p-4 max-w-7xl mx-auto">
      <h1 className="font-montserrat text-2xl text-[#532D16] mb-6">A minha seleção</h1>

      {selected.length === 0 ? (
        <div className="text-center py-12">
          <p className="font-merriweather text-gray-500 mb-4">Ainda não selecionou nenhum produto.</p>
          <a href="/list" className="btn-primary inline-block">Ver catálogo</a>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {selected.map((product, index) => (
              <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md border border-[#808080]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                  onError={(e) => { e.currentTarget.src = '/assets/images/placeholder.svg'; }}
                />
                <div className="flex-1">
                  <h3 className="font-montserrat font-semibold text-[#532D16]">{product.name}</h3>
                  <p className="font-merriweather text-sm text-gray-600">{product.description}</p>
                  <p className="font-montserrat text-sm font-bold text-[#F27EA5]">
                    {product.price_Kz ? Number(product.price_Kz).toLocaleString('pt-AO') + ' Kz' : 'Sob consulta'}
                  </p>
                </div>
                <button
                  onClick={() => toggle(product)}
                  className="btn-secondary text-sm"
                >
                  Remover
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 rounded-lg shadow-md border border-[#808080] mb-6">
            <div className="flex justify-between items-center">
              <span className="font-montserrat font-semibold text-[#532D16]">Total estimado:</span>
              <span className="font-montserrat text-xl font-bold text-[#F27EA5]">
                {total.toLocaleString('pt-AO')} Kz
              </span>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            <WhatsAppButton selected={selected} />
            <button onClick={clear} className="btn-secondary">Limpar seleção</button>
          </div>
        </>
      )}
    </main>
  );
}
