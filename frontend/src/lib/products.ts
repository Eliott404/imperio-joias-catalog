export interface Product {
  name: string;
  description: string;
  price_Kz: string;
  category: string;
  image: string;
}

export const allProducts: Product[] = [
  {
    "name": "Alianças E Aneis",
    "description": "DE NOIVADO",
    "price_Kz": "",
    "category": "Aliança",
    "image": "/assets/images/p-001-000.jpg"
  },
  {
    "name": "Alianças Tradicionais Finas",
    "description": "ESPESSURA DA ALIANÇA COM DIREITO A 1O ANOS",
    "price_Kz": "340000",
    "category": "Aliança",
    "image": "/assets/images/p-003-003.jpg"
  },
  {
    "name": "Alianças Quadradas Finas",
    "description": "DATA COM DIREITO A 1O ANOS DE ASSISTENCIA",
    "price_Kz": "365000",
    "category": "Aliança",
    "image": "/assets/images/p-004-004.jpg"
  },
  {
    "name": "Alianças Quadradas Finas Com Friso Ao",
    "description": "MEIO",
    "price_Kz": "",
    "category": "Aliança",
    "image": "/assets/images/p-004-005.jpg"
  },
  {
    "name": "Anel De Noivado Quadrado 2 Frisos Fino",
    "description": "",
    "price_Kz": "320000",
    "category": "Anel",
    "image": "/assets/images/p-005-006.jpg"
  },
  {
    "name": "Anel De Noivado Trançado",
    "description": "",
    "price_Kz": "280000",
    "category": "Anel",
    "image": "/assets/images/p-005-007.jpg"
  },
  {
    "name": "Anel De Noivaqdo Uma Abertura E 1 Friso",
    "description": "",
    "price_Kz": "425000",
    "category": "Anel",
    "image": "/assets/images/p-006-008.jpg"
  },
  {
    "name": "Anel De Noivado Quadrado Maior 3Mm",
    "description": "",
    "price_Kz": "510000",
    "category": "Anel",
    "image": "/assets/images/p-006-009.jpg"
  },
  {
    "name": "Anel De Noivado Cravado",
    "description": "ASSISTENCIA TECNICA 3 ANOS",
    "price_Kz": "330000",
    "category": "Anel",
    "image": "/assets/images/p-007-010.jpg"
  },
  {
    "name": "Anel De Noivado Cravado",
    "description": "PEDRA OVAL",
    "price_Kz": "415000",
    "category": "Anel",
    "image": "/assets/images/p-007-011.jpg"
  },
  {
    "name": "Par De Alianças Cravadas",
    "description": "6 PEDRAS 5MM",
    "price_Kz": "765000",
    "category": "Aliança",
    "image": "/assets/images/p-008-012.jpg"
  },
  {
    "name": "Alianças Ouro E Prata",
    "description": "4MM",
    "price_Kz": "405000",
    "category": "Aliança",
    "image": "/assets/images/p-008-013.jpg"
  },
  {
    "name": "Alianças Quadradas Lisas",
    "description": "",
    "price_Kz": "480000",
    "category": "Aliança",
    "image": "/assets/images/p-009-014.jpg"
  },
  {
    "name": "Alianças Quadradas Cravadas",
    "description": "",
    "price_Kz": "690000",
    "category": "Aliança",
    "image": "/assets/images/p-009-015.jpg"
  },
  {
    "name": "Alianças Quadradas Brilho Lateral,",
    "description": "FRISO AO MEIO E BAÇO",
    "price_Kz": "650000",
    "category": "Aliança",
    "image": "/assets/images/p-010-016.jpg"
  },
  {
    "name": "Alianças Quadradas 2 Frisos",
    "description": "SEPARADOS",
    "price_Kz": "485000",
    "category": "Aliança",
    "image": "/assets/images/p-010-017.jpg"
  },
  {
    "name": "Alianças Tradicionais",
    "description": "GRAVAÇÃO DOS NOMES E DATAS",
    "price_Kz": "485000",
    "category": "Aliança",
    "image": "/assets/images/p-011-018.jpg"
  },
  {
    "name": "Alianças Tradicionais",
    "description": "GROSSAS",
    "price_Kz": "2040000",
    "category": "Aliança",
    "image": "/assets/images/p-011-019.jpg"
  },
  {
    "name": "Alianças Tradicionais 5 Mm",
    "description": "GRAVAÇÃO DOS NOMES E DATAS",
    "price_Kz": "690000",
    "category": "Aliança",
    "image": "/assets/images/p-012-020.jpg"
  },
  {
    "name": "Anel De Nó",
    "description": "110.000,00 9K",
    "price_Kz": "220000",
    "category": "Anel",
    "image": "/assets/images/p-012-021.jpg"
  }
];

export const categories: string[] = Array.from(
  new Set(allProducts.map((p) => p.category))
);