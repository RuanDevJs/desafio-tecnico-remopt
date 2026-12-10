import type { FindOptions, InferAttributes } from "sequelize";
import { Product } from "../../models/product.js";

export default class FindAllProductsUseCase {
  async execute(options?: FindOptions<InferAttributes<Product>>): Promise<Product[]> {
    if (options !== undefined) return await Product.findAll(options);
    return await Product.findAll({ order: [["name", "ASC"]] });
  }
}
