import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";
import type { UpdateProductPayload } from "./product-payload.js";

function formatPrice(price: number): string {
  return price.toFixed(2);
}

export default class UpdateProductUseCase {
  async execute(id: string, payload: UpdateProductPayload): Promise<Product> {
    const product = await Product.findByPk(id);

    if (!product) {
      throw new NotFoundError("Produto não encontrado.");
    }

    if (payload.name !== undefined) {
      product.name = payload.name;
    }

    if (payload.price !== undefined) {
      product.price = formatPrice(payload.price);
    }

    if (payload.stock !== undefined) {
      product.stock = payload.stock;
    }

    await product.save();
    return product;
  }
}
