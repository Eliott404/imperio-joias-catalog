"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product } from "./products";

interface SelectionContextType {
  selected: Product[];
  toggle: (product: Product) => void;
  isSelected: (product: Product) => boolean;
  clear: () => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

const STORAGE_KEY = "catalogo-selection";

function sameProduct(a: Product, b: Product) {
  return a.name === b.name && a.description === b.description;
}

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSelected(JSON.parse(raw));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
    }
  }, [selected, hydrated]);

  const toggle = (product: Product) => {
    setSelected((prev) =>
      prev.some((s) => sameProduct(s, product))
        ? prev.filter((s) => !sameProduct(s, product))
        : [...prev, product]
    );
  };

  const isSelected = (product: Product) =>
    selected.some((s) => sameProduct(s, product));

  const clear = () => setSelected([]);

  return (
    <SelectionContext.Provider value={{ selected, toggle, isSelected, clear }}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useSelection must be used within SelectionProvider");
  return ctx;
}
