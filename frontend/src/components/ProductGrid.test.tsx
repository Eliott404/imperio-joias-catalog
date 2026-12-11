import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductGrid } from "./ProductGrid";
import { Product } from "@/lib/products";

const p1: Product = {
  name: "Anel A",
  description: "dA",
  price_Kz: "100000",
  category: "Anel",
  image: "/assets/images/a.jpg",
};
const p2: Product = {
  name: "Aliança B",
  description: "dB",
  price_Kz: "",
  category: "Aliança",
  image: "/assets/images/b.jpg",
};

describe("ProductGrid", () => {
  it("renderiza um cartão por produto", () => {
    render(<ProductGrid products={[p1, p2]} />);
    expect(screen.getByText("Anel A")).toBeInTheDocument();
    expect(screen.getByText("Aliança B")).toBeInTheDocument();
  });

  it("mostra estado vazio quando não há produtos", () => {
    render(<ProductGrid products={[]} />);
    expect(screen.getByText("Nenhum produto encontrado")).toBeInTheDocument();
  });

  it("marca como selecionado apenas o produto presente na seleção", () => {
    render(<ProductGrid products={[p1, p2]} selected={[p1]} />);
    expect(screen.getAllByRole("button", { name: "Remover" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "Selecionar" })).toHaveLength(1);
  });

  it("distingue homónimos pela descrição", () => {
    const homonimo: Product = { ...p1, description: "outra" };
    render(<ProductGrid products={[p1, homonimo]} selected={[p1]} />);
    expect(screen.getAllByRole("button", { name: "Remover" })).toHaveLength(1);
    expect(screen.getAllByRole("button", { name: "Selecionar" })).toHaveLength(1);
  });

  it("propaga onSelect com o produto clicado", async () => {
    const onSelect = jest.fn();
    const user = userEvent.setup();
    render(<ProductGrid products={[p1, p2]} onSelect={onSelect} />);
    await user.click(screen.getAllByRole("button", { name: "Selecionar" })[1]);
    expect(onSelect).toHaveBeenCalledWith(p2);
  });

  it("funciona sem selected nem onSelect", () => {
    render(<ProductGrid products={[p1]} />);
    expect(screen.getByRole("button", { name: "Selecionar" })).toBeInTheDocument();
  });
});
