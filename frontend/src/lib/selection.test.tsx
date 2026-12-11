import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SelectionProvider, useSelection } from "./selection";
import { allProducts, Product } from "./products";

const STORAGE_KEY = "catalogo-selection";

const produtoA: Product = {
  name: "Produto A",
  description: "desc A",
  price_Kz: "100000",
  category: "Anel",
  image: "/assets/images/a.jpg",
};
const produtoB: Product = {
  name: "Produto B",
  description: "desc B",
  price_Kz: "200000",
  category: "Aliança",
  image: "/assets/images/b.jpg",
};

function Harness() {
  const { selected, toggle, isSelected, clear } = useSelection();
  return (
    <div>
      <span data-testid="count">{selected.length}</span>
      <span data-testid="names">{selected.map((p) => p.name).join(",")}</span>
      <span data-testid="isA">{String(isSelected(produtoA))}</span>
      <button onClick={() => toggle(produtoA)}>toggleA</button>
      <button onClick={() => toggle(produtoB)}>toggleB</button>
      <button onClick={clear}>clear</button>
    </div>
  );
}

function renderHarness() {
  return render(
    <SelectionProvider>
      <Harness />
    </SelectionProvider>
  );
}

describe("SelectionProvider", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("começa vazio", async () => {
    renderHarness();
    expect(await screen.findByTestId("count")).toHaveTextContent("0");
  });

  it("adiciona um produto", async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText("toggleA"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
    expect(screen.getByTestId("names")).toHaveTextContent("Produto A");
    expect(screen.getByTestId("isA")).toHaveTextContent("true");
  });

  it("remove o mesmo produto ao alternar de novo", async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText("toggleA"));
    await user.click(screen.getByText("toggleA"));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
    expect(screen.getByTestId("isA")).toHaveTextContent("false");
  });

  it("mantém vários produtos e a ordem de inserção", async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText("toggleA"));
    await user.click(screen.getByText("toggleB"));
    expect(screen.getByTestId("names")).toHaveTextContent("Produto A,Produto B");
  });

  it("clear esvazia a seleção", async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText("toggleA"));
    await user.click(screen.getByText("toggleB"));
    await user.click(screen.getByText("clear"));
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });

  it("persiste a seleção em localStorage", async () => {
    const user = userEvent.setup();
    renderHarness();
    await user.click(screen.getByText("toggleA"));
    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw as string)).toHaveLength(1);
    expect(JSON.parse(raw as string)[0].name).toBe("Produto A");
  });

  it("restaura a seleção guardada em localStorage", async () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([produtoB]));
    renderHarness();
    expect(await screen.findByTestId("count")).toHaveTextContent("1");
    expect(screen.getByTestId("names")).toHaveTextContent("Produto B");
  });

  it("ignora localStorage corrompido sem rebentar", async () => {
    localStorage.setItem(STORAGE_KEY, "{isto não é json");
    renderHarness();
    expect(await screen.findByTestId("count")).toHaveTextContent("0");
  });

  it("trata produtos homónimos como distintos quando a descrição difere", async () => {
    const homonimo: Product = { ...produtoA, description: "outra descrição" };
    function Two() {
      const { selected, toggle } = useSelection();
      return (
        <div>
          <span data-testid="count">{selected.length}</span>
          <button onClick={() => toggle(produtoA)}>a</button>
          <button onClick={() => toggle(homonimo)}>b</button>
        </div>
      );
    }
    const user = userEvent.setup();
    render(
      <SelectionProvider>
        <Two />
      </SelectionProvider>
    );
    await user.click(screen.getByText("a"));
    await user.click(screen.getByText("b"));
    expect(screen.getByTestId("count")).toHaveTextContent("2");
  });

  it("lida com produtos reais do catálogo", async () => {
    function Real() {
      const { selected, toggle } = useSelection();
      return (
        <div>
          <span data-testid="count">{selected.length}</span>
          <button onClick={() => toggle(allProducts[0])}>add</button>
        </div>
      );
    }
    const user = userEvent.setup();
    render(
      <SelectionProvider>
        <Real />
      </SelectionProvider>
    );
    await user.click(screen.getByText("add"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");
  });
});

describe("useSelection", () => {
  it("lança erro fora do provider", () => {
    const spy = jest.spyOn(console, "error").mockImplementation(() => {});
    function Lonely() {
      useSelection();
      return null;
    }
    expect(() => render(<Lonely />)).toThrow(
      "useSelection must be used within SelectionProvider"
    );
    spy.mockRestore();
  });
});
