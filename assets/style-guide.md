# Guia de Identidade Visual – Catálogo Império das Joias

## Paleta de Cores

Extrai‑da‑primeira‑página do PDF (exemplo):

- **Cor Principal**: ![#F27EA5](https://via.placeholder.com/15/F27EA5/000000?text=+) `#F27EA5` – rosa‑pêssego vibrante (RGB 242,126,165)
- **Cor Secundária**: ![#532D16](https://via.placeholder.com/15/532D16/000000?text=+) `#532D16` – marrom escuro, usado para texto e detalhes.
- **Neutro Claro**: ![#FFFFFF](https://via.placeholder.com/15/FFFFFF/000000?text=+) `#FFFFFF` – fundo branco.
- **Neutro Escuro**: ![#000000](https://via.placeholder.com/15/000000/FFFFFF?text=+) `#000000` – preto para contraste.
- **Cinza Médio**: ![#808080](https://via.placeholder.com/15/808080/000000?text=+) `#808080` – usado em bordas e states desativados.

> *Obs.: As cores foram obtidas a partir da primeira página do PDF fornecido. Ajuste fino pode ser feito posteriormente.*

## Tipografia

| Família | Peso | Uso recomendado |
|---------|------|-----------------|
| **Montserrat** | 300, 400, 600 | Títulos, botões, chamadas de ação. |
| **Merriweather** | 400, 700 | Texto de corpo, descrições de produto. |

**Exemplo de CSS (Tailwind custom):**
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600&family=Merriweather:wght@400;700&display=swap');

@layer base {
  body { @apply font-merriweather text-base text-gray-800; }
  h1, h2, h3, .heading { @apply font-montserrat font-semibold; }
}
```

## Componentes UI (Tailwind)

### Botão Primário
```html
<button class="bg-[#F27EA5] text-white font-montserrat font-medium py-2 px-4 rounded hover:bg-[#E06B93] transition">
  Comprar
</button>
```

### Botão Secundário
```html
<button class="bg-white text-[#532D16] border border-[#532D16] font-montserrat font-medium py-2 px-4 rounded hover:bg-[#F5F5F5] transition">
  Ver Detalhes
</button>
```

### Cartão de Produto
```html
<div class="bg-white shadow-md rounded-lg overflow-hidden max-w-xs">
  <img src="/path/to/img.jpg" alt="Anel" class="w-full h-48 object-cover">
  <div class="p-4">
    <h3 class="font-montserrat font-semibold text-lg text-[#532D16]">Anel de Ouro</h3>
    <p class="font-merriweather text-sm text-gray-600 mt-1">Descrição breve do produto.</p>
    <div class="mt-3 flex justify-between items-center">
      <span class="font-montserrat font-bold text-[#F27EA5]">$199</span>
      <button class="bg-[#F27EA5] text-white py-1 px-3 rounded">Comprar</button>
    </div>
  </div>
</div>
```

## Espaçamentos e Layout

- **Gutter padrão**: `1.5rem` (24 px) entre colunas.
- **Margens internas**: `0.75rem` (12 px) para componentes pequenos.
- **Breakpoint**: Mobile‑first, com breakpoints Tailwind padrão (`sm`, `md`, `lg`, `xl`).

## Uso de Imagens

- Todas as imagens devem ser otimizadas em **WebP**, tamanho máximo **150 KB**.
- Aspect ratio recomendado **4:3** para fotos de produto.

---

Este guia serve como base para o desenvolvimento do catálogo digital. Qualquer ajuste futuro deve ser registrado aqui.
