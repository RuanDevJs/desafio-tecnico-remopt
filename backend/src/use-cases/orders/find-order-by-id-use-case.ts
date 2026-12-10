import type { FindOptions, InferAttributes } from "sequelize";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order } from "../../models/order.js";

export default class FindOrderByIdUseCase {
  async execute(id: string, options?: FindOptions<InferAttributes<Order>>): Promise<Order> {
    const order = await Order.findByPk(id, options);

    if (!order) throw new NotFoundError("Pedido não encontrado.");

    return order;
  }
}
