import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";

export default class FindProductByIdUseCase {
  async execute(id: string): Promise<Product> {
    const product = await Product.findByPk(id);

    if (!product) {
      throw new NotFoundError("Produto não encontrado.");
    }

    return product;
  }
}
