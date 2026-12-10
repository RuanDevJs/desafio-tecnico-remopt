import type { FindOptions, InferAttributes } from "sequelize";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order, OrderItem, Product } from "../../models/index.js";

const orderWithItems: FindOptions<InferAttributes<Order>> = {
  include: [
    {
      model: OrderItem,
      include: [{ model: Product, attributes: ["id", "name"] }],
    },
  ],
  order: [[OrderItem, "createdAt", "ASC"]],
};

export default class FindOrderByIdUseCase {
  async execute(id: string, options?: FindOptions<InferAttributes<Order>>): Promise<Order> {
    const order = await Order.findByPk(id, options ?? orderWithItems);

    if (!order) throw new NotFoundError("Pedido não encontrado.");

    return order;
  }
}
