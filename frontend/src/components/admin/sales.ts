import { formatBRL, formatOrderDate, shortOrderId } from "@/components/orders/format";
import type { Order, OrderItem } from "@/types/order";
import type { Product } from "@/types/product";

export const LOW_STOCK_THRESHOLD = 15;
export const CHART_LIMIT = 8;

export type RankedSale = {
  id: string;
  name: string;
  quantity: number;
};

export type ChartBar = {
  id: string;
  label: string;
  value: number;
  displayValue: string;
};

function compareName(left: { name: string }, right: { name: string }) {
  return left.name.localeCompare(right.name, "pt-BR");
}

function orderAmount(order: Order) {
  const amount = Number(order.total);
  return Number.isFinite(amount) ? amount : 0;
}

function readProduct(item: OrderItem) {
  const product = item.Product;

  if (!product?.id || !product.name) {
    return null;
  }

  return product;
}

export function totalSalesAmount(orders: Order[]) {
  return orders.reduce((sum, order) => sum + orderAmount(order), 0);
}

export function productsByUnitsSold(orders: Order[]): RankedSale[] {
  const totals = new Map<string, RankedSale>();

  for (const order of orders) {
    for (const item of order.OrderItems) {
      const product = readProduct(item);

      if (!product) {
        continue;
      }

      const current = totals.get(product.id);
      totals.set(product.id, {
        id: product.id,
        name: product.name,
        quantity: (current?.quantity ?? 0) + item.quantity,
      });
    }
  }

  return [...totals.values()].sort((left, right) => right.quantity - left.quantity || compareName(left, right));
}

export function salesChampion(orders: Order[]) {
  return productsByUnitsSold(orders)[0] ?? null;
}

export function lowestSales(orders: Order[], products: Product[]) {
  const sold = new Map(productsByUnitsSold(orders).map((item) => [item.id, item.quantity]));
  const rows =
    products.length > 0
      ? products.map((product) => ({
          id: product.id,
          name: product.name,
          quantity: sold.get(product.id) ?? 0,
        }))
      : productsByUnitsSold(orders);

  return [...rows].sort((left, right) => left.quantity - right.quantity || compareName(left, right))[0] ?? null;
}

export function productsOutOfStock(products: Product[]) {
  return products
    .filter((product) => product.stock === 0)
    .sort((left, right) => compareName(left, right));
}

export function productsLowOnStock(products: Product[]) {
  return products
    .filter((product) => product.stock > 0 && product.stock < LOW_STOCK_THRESHOLD)
    .sort((left, right) => left.stock - right.stock || compareName(left, right));
}

function soldUnitsLabel(quantity: number) {
  if (quantity === 1) {
    return "1 un. vendida";
  }

  return `${quantity} un. vendidas`;
}

export function productSalesBars(orders: Order[]) {
  const ranked = productsByUnitsSold(orders);

  return {
    total: ranked.length,
    bars: ranked.slice(0, CHART_LIMIT).map((item) => ({
      id: item.id,
      label: item.name,
      value: item.quantity,
      displayValue: soldUnitsLabel(item.quantity),
    })),
  };
}

export function salesByDayBars(orders: Order[]): ChartBar[] {
  const counts = new Map<string, number>();

  for (const order of orders) {
    const day = order.createdAt.slice(0, 10);
    counts.set(day, (counts.get(day) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((left, right) => left[0].localeCompare(right[0]))
    .map(([day, count]) => ({
      id: day,
      label: formatOrderDate(day),
      value: count,
      displayValue: String(count),
    }));
}

export function biggestSaleBars(orders: Order[]) {
  const ranked = [...orders].sort((left, right) => orderAmount(right) - orderAmount(left));

  return {
    total: ranked.length,
    bars: ranked.slice(0, CHART_LIMIT).map((order) => ({
      id: order.id,
      label: `#${shortOrderId(order.id)} · ${formatOrderDate(order.createdAt)}`,
      value: orderAmount(order),
      displayValue: formatBRL(order.total),
    })),
  };
}
