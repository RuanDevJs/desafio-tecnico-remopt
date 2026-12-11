export function formatBRL(value: string | number) {
  const amount = typeof value === "string" ? Number(value) : value;
  const [whole = "0", fraction = "00"] = amount.toFixed(2).split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return `R$ ${grouped},${fraction}`;
}

export function formatOrderDate(iso: string) {
  const [year, month, day] = iso.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}

export function formatOrderDateTime(iso: string) {
  return `${formatOrderDate(iso)} · ${iso.slice(11, 16)}`;
}

export function shortOrderId(id: string) {
  return id.slice(0, 8).toUpperCase();
}

function priceToCents(price: string) {
  const normalized = price.trim().replace(",", ".");
  const [whole = "0", fraction = ""] = normalized.split(".");
  const reais = Number(whole);
  const cents = Number((fraction + "00").slice(0, 2));

  if (!Number.isInteger(reais) || !Number.isInteger(cents)) {
    return null;
  }

  return reais * 100 + cents;
}

export function formatLineSubtotal(unitPrice: string, quantity: number) {
  const cents = priceToCents(unitPrice);

  if (cents === null) {
    return "—";
  }

  return formatBRL(cents * quantity / 100);
}

export function itemsLabel(count: number) {
  if (count === 1) {
    return "1 ITEM";
  }

  return `${count} ITENS`;
}

export function unitsLabel(quantity: number) {
  if (quantity === 1) {
    return "1 UNIDADE";
  }

  return `${quantity} UNIDADES`;
}

export function padIndex(value: number) {
  return String(value).padStart(2, "0");
}
