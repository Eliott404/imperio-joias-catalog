"use client";

import { categories } from "@/lib/products";

export type SortOption = "price-asc" | "price-desc" | "name";

interface FilterBarProps {
  sortBy: SortOption;
  onSort: (sort: SortOption) => void;
  category: string | null;
  onCategory: (category: string | null) => void;
}

export function FilterBar({ sortBy, onSort, category, onCategory }: FilterBarProps) {
  return (
    <div className="bg-white rounded-lg p-4 mb-6 shadow-md border border-[#808080]">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="font-montserrat text-sm text-[#532D16] mb-2">Categoria</label>
          <select
            value={category ?? ''}
            onChange={(e) => onCategory(e.target.value || null)}
            className="w-full py-2 px-3 border border-[#808080] rounded font-montserrat text-sm"
          >
            <option value="">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-montserrat text-sm text-[#532D16] mb-2">Ordenar por</label>
          <select
            value={sortBy}
            onChange={(e) => onSort(e.target.value as SortOption)}
            className="w-full py-2 px-3 border border-[#808080] rounded font-montserrat text-sm"
          >
            <option value="price-asc">Preço: menor para maior</option>
            <option value="price-desc">Preço: maior para menor</option>
            <option value="name">Nome: A-Z</option>
          </select>
        </div>
      </div>
    </div>
  );
}
