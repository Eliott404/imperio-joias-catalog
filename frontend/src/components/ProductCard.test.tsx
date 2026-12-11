import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard } from "./ProductCard";
import { Product } from "@/lib/products";

const produto: Product = {
  name: "Anel De Noivado Cravado",
  description: "PEDRA OVAL",
  price_Kz: "415000",
  category: "Anel",
  image: "/assets/images/p-007-011.jpg",
};

const semPreco: Product = {
  ...produto,
  name: "Alianças E Aneis",
  price_Kz: "",
};

describe("ProductCard", () => {
  it("mostra nome, descrição e preço formatado", () => {
    render(<ProductCard product={produto} />);
    expect(screen.getByText("Anel De Noivado Cravado")).toBeInTheDocument();
    expect(screen.getByText("PEDRA OVAL")).toBeInTheDocument();
    expect(screen.getByText(/415/)).toBeInTheDocument();
    expect(screen.getByText(/Kz/)).toBeInTheDocument();
  });

  it("mostra 'Sob consulta' quando não há preço", () => {
    render(<ProductCard product={semPreco} />);
    expect(screen.getByText("Sob consulta")).toBeInTheDocument();
  });

  it("não renderiza parágrafo de descrição quando está vazia", () => {
    render(<ProductCard product={{ ...produto, description: "" }} />);
    expect(screen.queryByText("PEDRA OVAL")).not.toBeInTheDocument();
  });

  it("renderiza a imagem com alt igual ao nome", () => {
    render(<ProductCard product={produto} />);
    expect(screen.getByAltText("Anel De Noivado Cravado")).toHaveAttribute(
      "src",
      "/assets/images/p-007-011.jpg"
    );
  });

  it("usa placeholder quando a imagem falha", () => {
    render(<ProductCard product={produto} />);
    const img = screen.getByAltText("Anel De Noivado Cravado") as HTMLImageElement;
    fireEvent.error(img);
    expect(img.getAttribute("src")).toBe("/placeholder.svg");
  });

  it("chama onSelect ao clicar no cartão", async () => {
    const onSelect = jest.fn();
    const user = userEvent.setup();
    render(<ProductCard product={produto} onSelect={onSelect} />);
    await user.click(screen.getByText("Anel De Noivado Cravado"));
    expect(onSelect).toHaveBeenCalledWith(produto);
  });

  it("chama onSelect ao clicar no botão Selecionar", async () => {
    const onSelect = jest.fn();
    const user = userEvent.setup();
    render(<ProductCard product={produto} onSelect={onSelect} />);
    await user.click(screen.getByRole("button", { name: "Selecionar" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(produto);
  });

  it("mostra 'Remover' e estilo secundário quando selecionado", () => {
    render(<ProductCard product={produto} selected />);
    const btn = screen.getByRole("button", { name: "Remover" });
    expect(btn).toBeInTheDocument();
    expect(btn.className).toContain("btn-secondary");
  });

  it("mostra 'Selecionar' e estilo primário quando não selecionado", () => {
    render(<ProductCard product={produto} />);
    const btn = screen.getByRole("button", { name: "Selecionar" });
    expect(btn.className).toContain("btn-primary");
  });

  it("aplica anel de destaque quando selecionado", () => {
    const { container } = render(<ProductCard product={produto} selected />);
    expect(container.firstChild).toHaveClass("ring-2");
  });

  it("não rebenta sem onSelect", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={produto} />);
    await user.click(screen.getByRole("button", { name: "Selecionar" }));
  });
});
