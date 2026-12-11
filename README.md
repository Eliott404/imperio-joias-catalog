# Catálogo de Joias

[![CI](https://github.com/Eliott404/imperio-joias-catalog/actions/workflows/ci.yml/badge.svg)](https://github.com/Eliott404/imperio-joias-catalog/actions/workflows/ci.yml)

Catálogo digital de joias com seleção de produtos e envio da escolha por WhatsApp.

O visitante navega pelo catálogo, filtra por categoria, ordena por preço e adiciona peças a uma seleção. No fim, o botão de WhatsApp gera uma mensagem já pré-preenchida com as peças escolhidas.

## Demonstração

Produção: <https://imperio-joias-catalog.vercel.app>

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**

## Estrutura de pastas

```
imperio-joias-catalog/
├── frontend/            # Aplicação Next.js
│   ├── src/
│   │   ├── app/         # Rotas: /, /list, /produto/[name], /selecao
│   │   ├── components/  # Header, Footer, ProductCard, ProductGrid, FilterBar, WhatsAppButton
│   │   └── lib/         # config.ts (contactos), products.ts (dados), selection.tsx (estado da seleção)
│   └── public/assets/images/   # Fotografias dos produtos
├── assets/              # Dados dos produtos (JSON/CSV) e identidade visual
├── design/              # Mockups e guia de estilo
└── .github/workflows/   # Integração contínua (ci.yml)
```

## Como correr localmente

Requisitos: Node.js 20 ou superior.

```bash
cd frontend
npm install
npm run dev
```

A aplicação fica disponível em <http://localhost:3000>.

Para gerar a versão de produção:

```bash
cd frontend
npm run build
npm run start
```

## Deploy

Alojado na **Vercel**, no projeto `imperio-joias-catalog`. Cada push para `main` desencadeia um novo deploy; o diretório de trabalho configurado na Vercel é `frontend`.

## Configuração

Os dados de contacto da loja estão centralizados em `frontend/src/lib/config.ts`:

```ts
export const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";
export const STORE_NAME = "Catálogo de Joias";
```

- **`WHATSAPP_NUMBER`** — número que recebe as mensagens, em formato internacional e só com dígitos (por exemplo, `244XXXXXXXXX`, sem `+`, sem espaços nem travessões).
- **`STORE_NAME`** — nome público apresentado no cabeçalho, no rodapé e nos metadados da página.

Este repositório é publicado com estes valores como **placeholders**: basta preencher `WHATSAPP_NUMBER` com o número real para os links de WhatsApp voltarem a funcionar em todo o site, sem alterar mais nada. A função `whatsappLink()` do mesmo ficheiro monta os links a partir dessa constante.

## Integração contínua

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) corre em cada push e pull request para `main`: instala dependências, verifica os tipos e compila o projeto.

## Licença

Uso privado. Todos os direitos reservados.
