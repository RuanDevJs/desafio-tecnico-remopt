import { Product } from "../../models/product.js";

export default class FindAllProductsUseCase {
  async execute(): Promise<Product[]> {
    return await Product.findAll({
      order: [["name", "ASC"]],
    });
  }
}
