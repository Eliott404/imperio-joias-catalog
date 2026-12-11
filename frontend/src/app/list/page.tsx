"use client";

import { useState, useMemo } from "react";
import { allProducts } from "@/lib/products";
import { FilterBar } from "@/components/FilterBar";
import { ProductGrid } from "@/components/ProductGrid";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useSelection } from "@/lib/selection";

export default function ListPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name'>('price-asc');
  const { selected, toggle } = useSelection();

  const products = useMemo(() => {
    const filtered = allProducts.filter(
      (p) => !selectedCategory || p.category === selectedCategory
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return Number(a.price_Kz) - Number(b.price_Kz);
      if (sortBy === 'price-desc') return Number(b.price_Kz) - Number(a.price_Kz);
      return a.name.localeCompare(b.name);
    });
  }, [selectedCategory, sortBy]);

  return (
    <main className="p-4 max-w-7xl mx-auto">
      <FilterBar
        sortBy={sortBy}
        onSort={setSortBy}
        category={selectedCategory}
        onCategory={setSelectedCategory}
      />
      <ProductGrid products={products} selected={selected} onSelect={toggle} />
      <WhatsAppButton selected={selected} />
    </main>
  );
}
