import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";

export default class DeleteProductUseCase {
  async execute(id: string): Promise<void> {
    const product = await Product.findByPk(id);

    if (!product) {
      throw new NotFoundError("Produto não encontrado.");
    }

    await product.destroy();
  }
}
