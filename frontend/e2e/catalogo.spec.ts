import { test, expect, Page, Locator } from "@playwright/test";

const STORAGE_KEY = "catalogo-selection";

function cardByName(page: Page, name: string): Locator {
  return page
    .locator("main .grid > div")
    .filter({ has: page.getByRole("heading", { name, exact: true }) });
}

async function adicionarPorNome(page: Page, name: string) {
  await page.goto("/list");
  await cardByName(page, name).getByRole("button", { name: "Selecionar" }).click();
}

async function precosVisiveis(page: Page): Promise<number[]> {
  const cards = page.locator("main .grid > div");
  const n = await cards.count();
  const valores: number[] = [];
  for (let i = 0; i < n; i++) {
    const texto = (await cards.nth(i).textContent()) ?? "";
    const m = texto.match(/([\d\s\u00a0.,]+)\s*Kz/);
    valores.push(m ? Number(m[1].replace(/[\s\u00a0.,]/g, "")) : NaN);
  }
  return valores;
}

test.describe("Catálogo — listagem", () => {
  test("home renderiza hero e grelha de produtos", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /elegância/i })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(20);
  });

  test("listagem mostra os 20 produtos", async ({ page }) => {
    await page.goto("/list");
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(20);
  });

  test("cada cartão mostra nome e preço ou 'Sob consulta'", async ({ page }) => {
    await page.goto("/list");
    const cards = page.locator("main .grid > div");
    await expect(cards).toHaveCount(20);
    await expect(page.getByText("Sob consulta")).toHaveCount(2);
  });

  test("página de detalhe mostra produto e botão de seleção", async ({ page }) => {
    await page.goto("/produto?name=Anel%20De%20N%C3%B3");
    await expect(page.getByRole("heading", { level: 1, name: "Anel De Nó" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Adicionar à seleção" })).toBeVisible();
    await expect(page.getByText(/220/)).toBeVisible();
  });

  test("produto inexistente mostra mensagem de não encontrado", async ({ page }) => {
    await page.goto("/produto?name=Produto%20Inexistente");
    await expect(page.getByText("Produto não encontrado")).toBeVisible();
    await expect(page.getByRole("link", { name: "Voltar ao catálogo" })).toBeVisible();
  });

  test("detalhe permite adicionar e remover da seleção", async ({ page }) => {
    await page.goto("/produto?name=Anel%20De%20N%C3%B3");
    await page.getByRole("button", { name: "Adicionar à seleção" }).click();
    await expect(page.getByRole("link", { name: /Seleção \(1\)/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "Remover da seleção" })).toBeVisible();
    await page.getByRole("button", { name: "Remover da seleção" }).click();
    await expect(page.getByRole("link", { name: "Seleção (0)" })).toBeVisible();
  });
});

test.describe("Catálogo — filtro por categoria", () => {
  test("filtrar por Anel mostra só anéis", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").first().selectOption("Anel");
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(7);
    await expect(page.locator("main .grid > div").filter({ hasText: "Aliança" })).toHaveCount(0);
  });

  test("filtrar por Aliança mostra só alianças", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").first().selectOption("Aliança");
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(13);
  });

  test("voltar a 'Todas as categorias' mostra tudo", async ({ page }) => {
    await page.goto("/list");
    const cat = page.locator("select").first();
    await cat.selectOption("Anel");
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(7);
    await cat.selectOption("");
    await expect(page.getByRole("button", { name: "Selecionar" })).toHaveCount(20);
  });

  test("filtro e ordenação combinam", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").first().selectOption("Anel");
    await page.locator("select").nth(1).selectOption("price-desc");
    const v = (await precosVisiveis(page)).filter((x) => !Number.isNaN(x));
    expect(v).toEqual([...v].sort((a, b) => b - a));
  });
});

test.describe("Catálogo — ordenação", () => {
  test("preço ascendente ordena os produtos com preço", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").nth(1).selectOption("price-asc");
    const v = (await precosVisiveis(page)).filter((x) => !Number.isNaN(x));
    expect(v).toEqual([...v].sort((a, b) => a - b));
  });

  test("preço descendente ordena os produtos com preço", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").nth(1).selectOption("price-desc");
    const v = (await precosVisiveis(page)).filter((x) => !Number.isNaN(x));
    expect(v).toEqual([...v].sort((a, b) => b - a));
  });

  test("nome A-Z ordena alfabeticamente", async ({ page }) => {
    await page.goto("/list");
    await page.locator("select").nth(1).selectOption("name");
    const titulos = await page.locator("main .grid h3").allTextContents();
    const ordenados = [...titulos].sort((a, b) => a.localeCompare(b, "pt"));
    expect(titulos).toEqual(ordenados);
  });

  test("produtos sem preço ficam no início em ordem ascendente (comportamento atual)", async ({
    page,
  }) => {
    await page.goto("/list");
    await page.locator("select").nth(1).selectOption("price-asc");
    const cards = page.locator("main .grid > div");
    // price_Kz vazio é convertido em 0, logo vem primeiro
    await expect(cards.first()).toContainText("Sob consulta");
  });
});

test.describe("Catálogo — seleção", () => {
  test("adicionar produto atualiza contador e botão", async ({ page }) => {
    await page.goto("/list");
    await cardByName(page, "Anel De Nó").getByRole("button", { name: "Selecionar" }).click();
    await expect(page.getByRole("link", { name: /Seleção \(1\)/ })).toBeVisible();
    await expect(
      cardByName(page, "Anel De Nó").getByRole("button", { name: "Remover" })
    ).toBeVisible();
  });

  test("remover produto volta ao estado inicial", async ({ page }) => {
    await page.goto("/list");
    const card = cardByName(page, "Anel De Nó");
    await card.getByRole("button", { name: "Selecionar" }).click();
    await card.getByRole("button", { name: "Remover" }).click();
    await expect(page.getByRole("link", { name: "Seleção (0)" })).toBeVisible();
    await expect(card.getByRole("button", { name: "Selecionar" })).toBeVisible();
  });

  test("seleção persiste em localStorage e sobrevive a recarregamento", async ({ page }) => {
    await adicionarPorNome(page, "Anel De Nó");
    const raw = await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw as string)).toHaveLength(1);
    expect(JSON.parse(raw as string)[0].name).toBe("Anel De Nó");
    await page.reload();
    await expect(page.getByRole("link", { name: /Seleção \(1\)/ })).toBeVisible();
  });

  test("seleção partilhada entre /list e /selecao", async ({ page }) => {
    await adicionarPorNome(page, "Anel De Nó");
    await page.goto("/selecao");
    await expect(page.getByRole("heading", { name: "A minha seleção" })).toBeVisible();
    await expect(page.getByText("Anel De Nó")).toBeVisible();
    await expect(page.getByRole("button", { name: "Remover" })).toHaveCount(1);
  });

  test("página de seleção vazia mostra estado vazio", async ({ page }) => {
    await page.goto("/selecao");
    await expect(page.getByText("Ainda não selecionou nenhum produto.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Ver catálogo" })).toBeVisible();
  });

  test("limpar seleção esvazia a página e o localStorage", async ({ page }) => {
    await adicionarPorNome(page, "Anel De Nó");
    await page.goto("/selecao");
    await page.getByRole("button", { name: "Limpar seleção" }).click();
    await expect(page.getByText("Ainda não selecionou nenhum produto.")).toBeVisible();
    const raw = await page.evaluate((k) => localStorage.getItem(k), STORAGE_KEY);
    expect(JSON.parse(raw as string)).toHaveLength(0);
  });

  test("total estimado soma os preços selecionados", async ({ page }) => {
    await page.goto("/list");
    await cardByName(page, "Alianças Tradicionais Finas")
      .getByRole("button", { name: "Selecionar" })
      .click();
    await cardByName(page, "Alianças Quadradas Finas")
      .getByRole("button", { name: "Selecionar" })
      .click();
    await page.goto("/selecao");
    await expect(page.getByText(/Total estimado:/)).toBeVisible();
    // 340000 + 365000 = 705000
    await expect(page.getByText(/705\s?000\s*Kz/)).toBeVisible();
  });

  test("produto sem preço não soma ao total", async ({ page }) => {
    await page.goto("/list");
    await cardByName(page, "Alianças E Aneis")
      .getByRole("button", { name: "Selecionar" })
      .click();
    await page.goto("/selecao");
    await expect(page.getByText(/Total estimado:/)).toBeVisible();
    await expect(page.getByText(/^0\s?Kz$/)).toBeVisible();
  });
});

test.describe("Catálogo — link WhatsApp", () => {
  test("número continua em placeholder (não substituir)", async ({ page }) => {
    await page.goto("/list");
    const href = await page
      .getByRole("link", { name: /Enviar seleção por WhatsApp/ })
      .getAttribute("href");
    expect(href).toContain("https://wa.me/SEU_NUMERO_AQUI");
  });

  test("botão da home tem link base com mensagem", async ({ page }) => {
    await page.goto("/");
    const href = await page.getByRole("link", { name: "Falar no WhatsApp" }).getAttribute("href");
    expect(href).toContain("https://wa.me/SEU_NUMERO_AQUI?text=");
  });

  test("com seleção, o link leva a mensagem pré-preenchida com os produtos", async ({ page }) => {
    await adicionarPorNome(page, "Anel De Nó");
    await page.goto("/selecao");
    const href = await page
      .getByRole("link", { name: /Enviar seleção por WhatsApp/ })
      .getAttribute("href");
    expect(href).toContain("https://wa.me/SEU_NUMERO_AQUI?text=");
    const msg = decodeURIComponent((href as string).split("?text=")[1]);
    expect(msg).toContain("Olá! Gostaria de orçamento para:");
    expect(msg).toContain("- Anel De Nó (110.000,00 9K) - 220");
    expect(msg).toContain("Kz");
  });

  test("botão mostra a contagem de produtos", async ({ page }) => {
    await adicionarPorNome(page, "Anel De Nó");
    await page.goto("/selecao");
    await expect(
      page.getByRole("link", { name: /Enviar seleção por WhatsApp \(1\)/ })
    ).toBeVisible();
  });
});
