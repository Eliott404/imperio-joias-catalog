"use client";

import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  selected?: boolean;
  onSelect?: (product: Product) => void;
}

export function ProductCard({ product, selected = false, onSelect }: ProductCardProps) {
  const price = product.price_Kz
    ? Number(product.price_Kz).toLocaleString('pt-AO') + ' Kz'
    : 'Sob consulta';

  return (
    <div
      onClick={() => onSelect?.(product)}
      className={`group bg-white shadow-sm hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden cursor-pointer ${selected ? 'ring-2 ring-[#F27EA5]' : ''}`}
    >
      <div className="aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = '/placeholder.svg';
          }}
        />
      </div>
      <div className="p-5">
        <h3 className="font-merriweather font-semibold text-lg text-[#532D16] leading-snug">{product.name}</h3>
        {product.description && (
          <p className="font-montserrat text-sm text-gray-600 mt-1">{product.description}</p>
        )}
        <div className="mt-4 flex justify-between items-center">
          <span className="font-montserrat font-bold text-[#F27EA5]">{price}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect?.(product); }}
            className={selected ? 'btn-secondary text-sm py-2 px-4' : 'btn-primary text-sm py-2 px-4'}
          >
            {selected ? 'Remover' : 'Selecionar'}
          </button>
        </div>
      </div>
    </div>
  );
}
