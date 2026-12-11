import { render, screen } from "@testing-library/react";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_NUMBER } from "@/lib/config";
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

function hrefOf(link: HTMLElement) {
  return link.getAttribute("href") as string;
}

describe("WhatsAppButton", () => {
  it("aponta para o número configurado", () => {
    render(<WhatsAppButton />);
    expect(hrefOf(screen.getByRole("link"))).toContain(`https://wa.me/${WHATSAPP_NUMBER}`);
  });

  it("abre em nova aba em segurança", () => {
    render(<WhatsAppButton />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("sem seleção não mostra contagem", () => {
    render(<WhatsAppButton selected={[]} />);
    expect(screen.getByRole("link")).toHaveTextContent("Enviar seleção por WhatsApp");
    expect(screen.getByRole("link").textContent).not.toMatch(/\(\d+\)/);
  });

  it("mostra a contagem de produtos selecionados", () => {
    render(<WhatsAppButton selected={[p1, p2]} />);
    expect(screen.getByRole("link")).toHaveTextContent("(2)");
  });

  it("inclui nome, descrição e preço de cada produto na mensagem", () => {
    render(<WhatsAppButton selected={[p1, p2]} />);
    const msg = decodeURIComponent(hrefOf(screen.getByRole("link")).split("?text=")[1]);
    expect(msg).toContain("Anel A (dA)");
    expect(msg).toContain("100");
    expect(msg).toContain("Kz");
    expect(msg).toContain("Aliança B (dB)");
    expect(msg).toContain("Sob consulta");
  });

  it("usa 'Sob consulta' para produtos sem preço", () => {
    render(<WhatsAppButton selected={[p2]} />);
    const msg = decodeURIComponent(hrefOf(screen.getByRole("link")).split("?text=")[1]);
    expect(msg).toContain("Sob consulta");
    expect(msg).not.toContain("0 Kz");
  });

  it("a mensagem começa pelo cumprimento e tem uma linha por produto", () => {
    render(<WhatsAppButton selected={[p1, p2]} />);
    const msg = decodeURIComponent(hrefOf(screen.getByRole("link")).split("?text=")[1]);
    const linhas = msg.split("\n");
    expect(linhas[0]).toBe("Olá! Gostaria de orçamento para:");
    expect(linhas.filter((l) => l.startsWith("- "))).toHaveLength(2);
  });

  it("sem seleção a mensagem não tem linhas de produto", () => {
    render(<WhatsAppButton selected={[]} />);
    const msg = decodeURIComponent(hrefOf(screen.getByRole("link")).split("?text=")[1]);
    expect(msg).not.toContain("- ");
  });
});
