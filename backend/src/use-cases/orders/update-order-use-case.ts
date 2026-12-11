import type { CreateOrderPayload } from "../../controllers/order-controller.js";
import { database } from "../../db/database.js";
import { InsufficientStockError } from "../../errors/insufficient-stock-error.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { OrderItem, Product } from "../../models/index.js";
import FindAllProductsUseCase from "../products/find-all-products-use-case.js";
import FindOrderByIdUseCase from "./find-order-by-id-use-case.js";

function decimalToCents(value: string): number {
  const [wholePart = "0", fractionPart = ""] = value.split(".");
  const fraction = fractionPart.padEnd(2, "0").slice(0, 2);
  return Number(wholePart) * 100 + Number(fraction);
}

function centsToDecimal(cents: number): string {
  const wholePart = Math.floor(cents / 100);
  const fractionPart = String(cents % 100).padStart(2, "0");
  return `${wholePart}.${fractionPart}`;
}

export default class UpdateOrderUseCase {
  async execute(id: string, payload: CreateOrderPayload) {
    const quantityByProductId = new Map<string, number>();
    const productIdsInCartOrder: string[] = [];

    payload.data.forEach(({ productId, quantity }) => {
      quantityByProductId.set(productId, quantity);
      productIdsInCartOrder.push(productId);
    });

    return await database.transaction(async (transaction) => {
      const findOrderByIdUseCase = new FindOrderByIdUseCase();
      const order = await findOrderByIdUseCase.execute(id, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      const currentItems = await OrderItem.findAll({
        where: { orderId: order.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
        order: [["id", "ASC"]],
      });

      const previousQuantityByProductId = new Map<string, number>();

      currentItems.forEach((item) => {
        previousQuantityByProductId.set(item.productId, item.quantity);
      });

      const productIds = [...new Set([...previousQuantityByProductId.keys(), ...productIdsInCartOrder])].sort();
      const productsList = await new FindAllProductsUseCase().execute({
        where: { id: productIds },
        order: [["id", "ASC"]],
        lock: true,
        transaction,
      });

      const productById = new Map<string, Product>(productsList.map((product) => [product.id, product]));
      const missingProducts = productIdsInCartOrder.filter((productId) => !productById.has(productId));

      if (missingProducts.length > 0) {
        throw new NotFoundError("Produtos não encontrado: " + missingProducts);
      }

      const insufficientProductNames: string[] = [];
      const nextStockByProductId = new Map<string, number>();

      /** Trecho do código que salva a versão prévia da quantidade dos PRODUTOS! **/
      productIds.forEach((productId) => {
        const product = productById.get(productId);
        if (!product) return;

        const previousQuantity = previousQuantityByProductId.get(productId) ?? 0;
        const nextQuantity = quantityByProductId.get(productId) ?? 0;
        const nextStock = product.stock + previousQuantity - nextQuantity;

        if (nextStock < 0) insufficientProductNames.push(product.name);
        nextStockByProductId.set(productId, nextStock);
      });

      if (insufficientProductNames.length > 0) {
        throw new InsufficientStockError(
          "A quantidade pedida não cabe no estoque de: " + insufficientProductNames.join(", "),
        );
      }

      let totalInCents = 0;

      /** Trecho do código que altera os PEDIDOS! Dessa forma, fazendo o UPDATE! **/

      const nextItems = productIdsInCartOrder.map((productId) => {
        const product = productById.get(productId);
        const quantity = quantityByProductId.get(productId);

        if (!product || quantity === undefined) throw new NotFoundError(`Produto não encontrado: ${productId}.`);

        totalInCents += decimalToCents(product.price) * quantity;

        return {
          orderId: order.id,
          productId: product.id,
          quantity,
          unitPrice: product.price,
        };
      });

      await OrderItem.destroy({ where: { orderId: order.id }, transaction });
      await OrderItem.bulkCreate(nextItems, { transaction });

      order.total = centsToDecimal(totalInCents);
      await order.save({ transaction });

      for (const [productId, nextStock] of nextStockByProductId) {
        const product = productById.get(productId);
        if (!product || product.stock === nextStock) continue;

        product.stock = nextStock;
        await product.save({ transaction });
      }

      return await findOrderByIdUseCase.execute(order.id, {
        include: [{ model: OrderItem, include: [{ model: Product, attributes: ["id", "name"] }] }],
        order: [[OrderItem, "createdAt", "ASC"]],
        transaction,
      });
    });
  }
}
