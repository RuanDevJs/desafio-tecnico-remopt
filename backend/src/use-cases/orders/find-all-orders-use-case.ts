import { Order, OrderItem, Product } from "../../models/index.js";

export default class FindAllOrdersUseCase {
  async execute(): Promise<Order[]> {
    return await Order.findAll({
      include: [
        {
          model: OrderItem,
          include: [{ model: Product, attributes: ["id", "name"] }],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
  }
}
