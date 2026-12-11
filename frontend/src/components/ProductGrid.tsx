"use client";

import { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  selected?: Product[];
  onSelect?: (product: Product) => void;
}

export function ProductGrid({ products, selected = [], onSelect }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
      {products.map((product, index) => (
        <ProductCard
          key={`${product.name}-${index}`}
          product={product}
          selected={selected.some((s) => s.name === product.name && s.description === product.description)}
          onSelect={onSelect}
        />
      ))}
      {products.length === 0 && (
        <div className="col-span-full text-center py-12 text-gray-500">
          Nenhum produto encontrado
        </div>
      )}
    </div>
  );
}