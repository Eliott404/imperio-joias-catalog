"use client";

import { Product, allProducts, categories } from "@/lib/products";
import { FilterBar } from "@/components/FilterBar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProductCard } from "@/components/ProductCard";
import { ProductGrid } from "@/components/ProductGrid";
import { useState } from "react";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name'>('price-asc');
  const [selected, setSelected] = useState<Product[]>([]);

  const filtered = allProducts.filter(
    (p) => !selectedCategory || p.category === selectedCategory
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return Number(a.price_Kz) - Number(b.price_Kz);
    if (sortBy === 'price-desc') return Number(b.price_Kz) - Number(a.price_Kz);
    return a.name.localeCompare(b.name);
  });

  const toggleProduct = (product: Product) => {
    setSelected((prev) =>
      prev.some((s) => s.name === product.name && s.description === product.description)
        ? prev.filter((s) => !(s.name === product.name && s.description === product.description))
        : [...prev, product]
    );
  };

  return (
    <main className="p-4 max-w-7xl mx-auto">
      {/* Hero section with strong CTA - Cullen pattern */}
      <section className="bg-gradient-to-r from-[#F27EA5] to-[#532D16] text-white py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-merriweather text-4xl md:text-5xl font-bold mb-6">Descubra a Elegância Atemporal</h1>
          <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Joias excecionais para momentos especiais. Cada peça conta uma história de sofisticação e bom gosto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/244945895802?text=Quero+selecionar+minhas+joias"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#532D16] font-montserrat font-medium px-6 py-3 rounded-lg hover:bg-[#E06B93] transition shadow-lg"
            >
              Falar no WhatsApp
            </a>
            <a
              href="/list"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white text-white font-montserrat font-medium px-6 py-3 rounded-lg hover:bg-opacity-30 transition"
            >
              Explorar Coleção
            </a>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl opacity-70 -translate-y-1/2 transform -rotate-6"></div>
      </section>

      {/* Explore blocks - categories/estilos - Cullen pattern */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-merriweather text-3xl md:text-4xl font-bold text-[#532D16] mb-12 text-center">Explore por Estilo</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <div
                key={cat}
                className="group bg-white rounded-lg p-4 hover:shadow-xl transition-shadow cursor-pointer"
              >
                <h3 className="font-montserrat font-semibold text-sm text-[#532D16] mb-2">{cat}</h3>
                <span className="font-merriweather text-xl text-[#F27EA5]">{allProducts.filter((p) => p.category === cat).length} peças</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid products={sorted} selected={selected} onSelect={toggleProduct} />
      <WhatsAppButton selected={selected} />
    </main>
  );
}