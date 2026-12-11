import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FilterBar } from "./FilterBar";
import { allProducts } from "@/lib/products";

function renderFilterBar(
  props: Partial<{
    sortBy: "price-asc" | "price-desc" | "name";
    category: string | null;
  }> = {}
) {
  const onSort = jest.fn();
  const onCategory = jest.fn();
  const utils = render(
    <FilterBar
      sortBy={props.sortBy ?? "price-asc"}
      onSort={onSort}
      category={props.category ?? null}
      onCategory={onCategory}
    />
  );
  return { ...utils, onSort, onCategory };
}

describe("FilterBar", () => {
  it("renderiza as opções de categoria a partir dos produtos", () => {
    renderFilterBar();
    const select = screen.getAllByRole("combobox")[0] as HTMLSelectElement;
    expect(Array.from(select.options).map((o) => o.value)).toEqual(["", "Aliança", "Anel"]);
    expect(screen.getByRole("option", { name: "Todas as categorias" })).toBeInTheDocument();
  });

  it("renderiza as três opções de ordenação", () => {
    renderFilterBar();
    const select = screen.getAllByRole("combobox")[1] as HTMLSelectElement;
    expect(Array.from(select.options).map((o) => o.value)).toEqual([
      "price-asc",
      "price-desc",
      "name",
    ]);
  });

  it("reflete o sortBy recebido", () => {
    renderFilterBar({ sortBy: "price-desc" });
    expect((screen.getAllByRole("combobox")[1] as HTMLSelectElement).value).toBe("price-desc");
  });

  it("reflete a categoria recebida", () => {
    renderFilterBar({ category: "Anel" });
    expect((screen.getAllByRole("combobox")[0] as HTMLSelectElement).value).toBe("Anel");
  });

  it("chama onSort ao mudar a ordenação", async () => {
    const user = userEvent.setup();
    const { onSort } = renderFilterBar();
    await user.selectOptions(screen.getAllByRole("combobox")[1], "name");
    expect(onSort).toHaveBeenCalledWith("name");
  });

  it("chama onCategory com a categoria escolhida", async () => {
    const user = userEvent.setup();
    const { onCategory } = renderFilterBar();
    await user.selectOptions(screen.getAllByRole("combobox")[0], "Anel");
    expect(onCategory).toHaveBeenCalledWith("Anel");
  });

  it("chama onCategory com null ao voltar a 'todas'", async () => {
    const user = userEvent.setup();
    const { onCategory } = renderFilterBar({ category: "Anel" });
    await user.selectOptions(screen.getAllByRole("combobox")[0], "");
    expect(onCategory).toHaveBeenCalledWith(null);
  });

  it("tem duas etiquetas (Categoria e Ordenar por)", () => {
    renderFilterBar();
    expect(screen.getByText("Categoria")).toBeInTheDocument();
    expect(screen.getByText("Ordenar por")).toBeInTheDocument();
  });

  it("as categorias correspondem às dos produtos", () => {
    renderFilterBar();
    const select = screen.getAllByRole("combobox")[0] as HTMLSelectElement;
    Array.from(select.options)
      .map((o) => o.value)
      .filter(Boolean)
      .forEach((c) => {
        expect(allProducts.some((p) => p.category === c)).toBe(true);
      });
  });
});
