import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "./Header";
import { SelectionProvider, useSelection } from "@/lib/selection";
import { STORE_NAME, WHATSAPP_NUMBER } from "@/lib/config";
import { allProducts } from "@/lib/products";

function AddButton() {
  const { toggle } = useSelection();
  return <button onClick={() => toggle(allProducts[1])}>add</button>;
}

function renderHeader() {
  return render(
    <SelectionProvider>
      <Header />
      <AddButton />
    </SelectionProvider>
  );
}

describe("Header", () => {
  beforeEach(() => localStorage.clear());

  it("mostra o nome da loja", () => {
    renderHeader();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(STORE_NAME);
  });

  it("tem links de navegação para as rotas principais", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Início" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Catálogo" })).toHaveAttribute("href", "/list");
    expect(screen.getByRole("link", { name: /Seleção/ })).toHaveAttribute("href", "/selecao");
  });

  it("mostra contador de seleção a zero", () => {
    renderHeader();
    expect(screen.getByRole("link", { name: "Seleção (0)" })).toBeInTheDocument();
  });

  it("atualiza o contador quando a seleção muda", async () => {
    const user = userEvent.setup();
    renderHeader();
    await user.click(screen.getByText("add"));
    expect(screen.getByRole("link", { name: "Seleção (1)" })).toBeInTheDocument();
  });

  it("botão WhatsApp aponta para o número configurado e abre nova aba", () => {
    renderHeader();
    const wa = screen.getByRole("link", { name: "WhatsApp" });
    expect(wa.getAttribute("href")).toContain(`https://wa.me/${WHATSAPP_NUMBER}`);
    expect(wa).toHaveAttribute("target", "_blank");
    expect(wa).toHaveAttribute("rel", "noopener noreferrer");
  });
});
