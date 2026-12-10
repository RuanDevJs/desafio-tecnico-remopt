import { database } from "../../db/database.js";
import { InsufficientStockError } from "../../errors/insufficient-stock-error.js";
import { OrderItem } from "../../models/index.js";
import FindAllProductsUseCase from "../products/find-all-products-use-case.js";
import FindOrderByIdUseCase from "./find-order-by-id-use-case.js";

export default class DeleteOrderUseCase {

  async execute(id: string): Promise<void> {
    await database.transaction(async (transaction) => {
      const order = await new FindOrderByIdUseCase().execute(id, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      const orderItems = await OrderItem.findAll({
        where: { orderId: order.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
        order: [["id", "ASC"]],
      });

      const quantityByProductId = new Map<string, number>();

      orderItems.forEach((item) => { quantityByProductId.set(item.productId, item.quantity); });

      const productIds = [...quantityByProductId.keys()].sort();

      if (productIds.length > 0) {
        const productsList = await new FindAllProductsUseCase().execute({
          where: { id: productIds },
          order: [["id", "ASC"]],
          lock: true,
          transaction,
        });

        const productById = new Map(productsList.map((product) => [product.id, product]));

        for (const productId of productIds) {
          const product = productById.get(productId);
          const quantity = quantityByProductId.get(productId);

          if (!product || quantity === undefined) throw new InsufficientStockError(`Inconsistência ao devolver estoque: ${productId}`);;

          product.stock += quantity;
          await product.save({ transaction });
        }
      }

      await OrderItem.destroy({ where: { orderId: order.id }, transaction });
      await order.destroy({ transaction });
    });
  }
}
