import { WHATSAPP_NUMBER, STORE_NAME, whatsappLink } from "./config";

describe("config", () => {
  it("mantém o número em placeholder (não deve ser substituído)", () => {
    expect(WHATSAPP_NUMBER).toBe("SEU_NUMERO_AQUI");
  });

  it("expõe um nome de loja não vazio", () => {
    expect(typeof STORE_NAME).toBe("string");
    expect(STORE_NAME.length).toBeGreaterThan(0);
  });

  describe("whatsappLink", () => {
    it("devolve o link base sem mensagem", () => {
      expect(whatsappLink()).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    });

    it("devolve o link base com mensagem undefined", () => {
      expect(whatsappLink(undefined)).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    });

    it("devolve o link base com mensagem vazia", () => {
      expect(whatsappLink("")).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    });

    it("acrescenta ?text= codificado quando há mensagem", () => {
      expect(whatsappLink("Olá")).toBe(
        `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1`
      );
    });

    it("codifica caracteres reservados e quebras de linha", () => {
      const msg = "Olá! Gostaria de orçamento para:\n- Anel (A) - 100 Kz";
      const url = whatsappLink(msg);
      expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
      expect(url).not.toContain("\n");
      expect(url).not.toContain(" ");
      expect(decodeURIComponent(url.split("?text=")[1])).toBe(msg);
    });

    it("codifica & e # para não partirem a query string", () => {
      const url = whatsappLink("A&B #1");
      expect(url).toContain("%26");
      expect(url).toContain("%23");
      expect(url.split("?text=")[1]).toBe("A%26B%20%231");
    });
  });
});
