import { Product } from "../../models/product.js";
import type { CreateProductPayload } from "./product-payload.js";

function formatPrice(price: number): string {
  return price.toFixed(2);
}

export default class CreateNewProductUseCase {
  async execute(payload: CreateProductPayload): Promise<Product> {
    return await Product.create({ name: payload.name, price: formatPrice(payload.price), stock: payload.stock });
  }
}
