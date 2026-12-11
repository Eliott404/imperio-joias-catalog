import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";
import { STORE_NAME } from "@/lib/config";

describe("Footer", () => {
  it("mostra o nome da loja", () => {
    render(<Footer />);
    expect(screen.getAllByText(new RegExp(STORE_NAME)).length).toBeGreaterThan(0);
  });

  it("mostra as três provas sociais", () => {
    render(<Footer />);
    expect(screen.getByText(/4\.9\/5/)).toBeInTheDocument();
    expect(screen.getByText("Garantia")).toBeInTheDocument();
    expect(screen.getByText("Entrega")).toBeInTheDocument();
  });

  it("mostra o aviso de contacto em breve (sem dados reais)", () => {
    render(<Footer />);
    expect(screen.getByText("Contacto disponível em breve")).toBeInTheDocument();
  });

  it("mostra o copyright com o ano e a loja", () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(`© 2026 ${STORE_NAME}`))).toBeInTheDocument();
  });

  it("não expõe números de telefone reais", () => {
    const { container } = render(<Footer />);
    expect(container.textContent).not.toMatch(/\d{9}/);
  });
});
