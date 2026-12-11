import type { Order } from "@/types/order";

export const mockOrders: Order[] = [
  {
    id: "8b3d1c2a-9f40-4e1a-9c3d-1a2b3c4d5e6f",
    total: "39.90",
    createdAt: "2026-12-11T08:12:00.000Z",
    items: [
      {
        id: "11111111-1111-4111-8111-111111111111",
        productName: "Arroz branco 5kg",
        quantity: 1,
        unitPrice: "22.90",
      },
      {
        id: "22222222-2222-4222-8222-222222222222",
        productName: "Feijão carioca 1kg",
        quantity: 2,
        unitPrice: "8.50",
      },
    ],
  },
  {
    id: "c4e21b90-2a11-4c77-b8d0-0f6a9e1d3c20",
    total: "28.54",
    createdAt: "2026-12-10T17:05:00.000Z",
    items: [
      {
        id: "33333333-3333-4333-8333-333333333333",
        productName: "Leite integral 1L",
        quantity: 3,
        unitPrice: "5.49",
      },
      {
        id: "44444444-4444-4444-8444-444444444444",
        productName: "Macarrão espaguete 500g",
        quantity: 2,
        unitPrice: "4.39",
      },
      {
        id: "55555555-5555-4555-8555-555555555555",
        productName: "Molho de tomate 340g",
        quantity: 1,
        unitPrice: "3.29",
      },
    ],
  },
  {
    id: "a91f0e44-6b2c-4d18-9e77-5c8b0a12f901",
    total: "18.90",
    createdAt: "2026-12-08T21:40:00.000Z",
    items: [
      {
        id: "66666666-6666-4666-8666-666666666666",
        productName: "Café torrado 500g",
        quantity: 1,
        unitPrice: "18.90",
      },
    ],
  },
];
