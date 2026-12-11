import type { IShoppingCartStore } from "@/stores/shopping-cart-store";
import type { Product } from "@/types/product";

export type CartLine = {
  id: string;
  name: string;
  quantity: number;
  stock: number | null;
  unitCents: number | null;
  subtotalCents: number | null;
};

export function priceToCents(price: string) {
  const normalized = price.trim().replace(",", ".");
  const [whole = "", fraction = ""] = normalized.split(".");
  const reais = Number(whole);
  const cents = Number((fraction + "00").slice(0, 2));

  if (!Number.isInteger(reais) || !Number.isInteger(cents)) {
    return null;
  }

  return reais * 100 + cents;
}

export function formatCents(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", {
    currency: "BRL",
    style: "currency",
  });
}

export function summarizeCart(items: IShoppingCartStore[], products: Product[]) {
  const productsById = new Map(products.map((product) => [product.id, product]));

  const lines: CartLine[] = items.map((item) => {
    const product = productsById.get(item.id);
    const unitCents = product ? priceToCents(product.price) : null;

    return {
      id: item.id,
      name: product?.name ?? "Produto indisponível",
      quantity: item.quantity,
      stock: product?.stock ?? null,
      unitCents,
      subtotalCents: unitCents === null ? null : unitCents * item.quantity,
    };
  });

  const totalCents = lines.reduce((sum, line) => sum + (line.subtotalCents ?? 0), 0);
  const totalItems = lines.reduce((sum, line) => sum + line.quantity, 0);

  return { lines, totalCents, totalItems };
}
