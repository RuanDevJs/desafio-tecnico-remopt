import { Op } from "sequelize";
import { Product } from "../../models/product.js";

export default class FindProductsByNameUseCase {
  async execute(name: string): Promise<Product[]> {
    return await Product.findAll({
      where: {
        name: {
          [Op.iLike]: `%${name}%`,
        },
      },
      order: [["name", "ASC"]],
    });
  }
}
