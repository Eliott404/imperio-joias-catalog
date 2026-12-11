"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { allProducts } from "@/lib/products";
import { useSelection } from "@/lib/selection";

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") || "";
  const decodedName = decodeURIComponent(name);
  const product = allProducts.find((p) => p.name === decodedName);
  const { toggle, isSelected } = useSelection();

  if (!product) {
    return (
      <main className="p-4 max-w-7xl mx-auto text-center">
        <h1 className="font-montserrat text-2xl text-[#532D16] mb-4">Produto não encontrado</h1>
        <a href="/list" className="btn-primary">Voltar ao catálogo</a>
      </main>
    );
  }

  const isSel = isSelected(product);
  const price = product.price_Kz
    ? Number(product.price_Kz).toLocaleString('pt-AO') + ' Kz'
    : 'Sob consulta';

  return (
    <main className="p-4 max-w-7xl mx-auto">
      <a href="/list" className="inline-block mb-6 text-[#F27EA5] font-montserrat hover:underline">
        ← Voltar ao catálogo
      </a>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 md:h-[500px] object-cover rounded-lg shadow-md"
            onError={(e) => { e.currentTarget.src = '/assets/images/placeholder.svg'; }}
          />
        </div>
        <div>
          <h1 className="font-montserrat text-3xl text-[#532D16] mb-2">{product.name}</h1>
          <p className="font-merriweather text-gray-600 mb-4">{product.description || 'Sem descrição'}</p>
          <p className="font-montserrat text-2xl font-bold text-[#F27EA5] mb-6">{price}</p>
          <p className="font-merriweather text-sm text-gray-500 mb-6">Categoria: {product.category}</p>
          <button
            onClick={() => toggle(product)}
            className={isSel ? 'btn-secondary' : 'btn-primary'}
            style={{ width: '100%' }}
          >
            {isSel ? 'Remover da seleção' : 'Adicionar à seleção'}
          </button>
        </div>
      </div>
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<main className="p-4 max-w-7xl mx-auto">Carregando...</main>}>
      <ProductDetailContent />
    </Suspense>
  );
}
