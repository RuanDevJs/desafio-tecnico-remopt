import { type ProductPayload, ProductPayloadSchema } from "@/services/products/product-payload";

export type ProductFormValues = {
  name: string;
  stock: string;
  price: string;
};

export type ProductFormErrors = {
  name?: string;
  stock?: string;
  price?: string;
};

export const emptyProductForm: ProductFormValues = {
  name: "",
  stock: "",
  price: "",
};

export type ProductFormResult =
  | { ok: true; payload: ProductPayload }
  | { ok: false; errors: ProductFormErrors };

export function formatPriceInput(value: number) {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatStoredPrice(price: string) {
  const value = Number(price);

  if (!Number.isFinite(value)) {
    return "";
  }

  return formatPriceInput(value);
}

export function parsePriceInput(raw: string) {
  const cleaned = raw.trim().replace(/\s/g, "").replace(/^R\$/i, "");

  if (!cleaned) {
    return null;
  }

  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");
  let normalized = cleaned;

  if (hasComma && hasDot) {
    normalized = cleaned.replace(/\./g, "").replace(",", ".");
  } else if (hasComma) {
    normalized = cleaned.replace(",", ".");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return null;
  }

  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function validateProductForm(values: ProductFormValues): ProductFormResult {
  const errors: ProductFormErrors = {};
  const name = values.name.trim();
  const stockText = values.stock.trim();
  const stock = /^\d+$/.test(stockText) ? Number(stockText) : null;
  const parsedPrice = parsePriceInput(values.price);
  const price = parsedPrice === null ? null : roundMoney(parsedPrice);

  if (name.length === 0) {
    errors.name = "Informe o nome do produto.";
  }

  if (stock === null) {
    errors.stock = "Informe a quantidade em estoque.";
  }

  if (price === null) {
    errors.price = "Informe um preço válido. Ex.: 22,90";
  } else if (price <= 0) {
    errors.price = "O preço deve ser maior que zero.";
  }

  if (errors.name || errors.stock || errors.price || stock === null || price === null) {
    return { ok: false, errors };
  }

  const parsed = ProductPayloadSchema.safeParse({ name, price, stock });

  if (!parsed.success) {
    let mapped = false;

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];

      if (field === "name" || field === "stock" || field === "price") {
        errors[field] = issue.message;
        mapped = true;
      }
    }

    if (!mapped) {
      errors.name = "Revise os dados do produto.";
    }

    return { ok: false, errors };
  }

  return { ok: true, payload: parsed.data };
}

export function sameProductValues(current: { name: string; stock: number; price: string }, payload: ProductPayload) {
  const price = Number(current.price);

  return (
    payload.name === current.name &&
    payload.stock === current.stock &&
    Number.isFinite(price) &&
    Math.round(payload.price * 100) === Math.round(price * 100)
  );
}
