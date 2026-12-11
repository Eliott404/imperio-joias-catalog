import { allProducts, categories, Product } from "./products";

describe("products", () => {
  it("tem 20 produtos", () => {
    expect(allProducts).toHaveLength(20);
  });

  it("cada produto tem os campos obrigatórios", () => {
    allProducts.forEach((p: Product) => {
      expect(typeof p.name).toBe("string");
      expect(p.name.trim().length).toBeGreaterThan(0);
      expect(typeof p.description).toBe("string");
      expect(typeof p.price_Kz).toBe("string");
      expect(typeof p.category).toBe("string");
      expect(p.image).toMatch(/^\/assets\/images\/.+\.(jpg|png|svg)$/);
    });
  });

  it("preços preenchidos são numéricos e positivos", () => {
    allProducts
      .filter((p) => p.price_Kz !== "")
      .forEach((p) => {
        expect(Number.isNaN(Number(p.price_Kz))).toBe(false);
        expect(Number(p.price_Kz)).toBeGreaterThan(0);
      });
  });

  it("tem produtos sem preço (ordenados à parte)", () => {
    const semPreco = allProducts.filter((p) => p.price_Kz === "");
    expect(semPreco.length).toBeGreaterThan(0);
  });

  it("categorias derivam dos produtos sem duplicados", () => {
    expect(categories).toEqual(["Aliança", "Anel"]);
    expect(new Set(categories).size).toBe(categories.length);
  });

  it("todas as categorias dos produtos estão na lista de categorias", () => {
    allProducts.forEach((p) => {
      expect(categories).toContain(p.category);
    });
  });

  it("não há dois produtos com o mesmo par nome+descrição", () => {
    const keys = allProducts.map((p) => `${p.name}||${p.description}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("existem nomes repetidos com descrições diferentes", () => {
    const names = allProducts.map((p) => p.name);
    const duplicados = names.filter((n, i) => names.indexOf(n) !== i);
    expect(duplicados.length).toBeGreaterThan(0);
  });
});
