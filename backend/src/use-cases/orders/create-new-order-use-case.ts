import type { CreateOrderPayload } from "../../controllers/order-controller.js";
import { database } from "../../db/database.js";
import { InsufficientStockError } from "../../errors/insufficient-stock-error.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { OrderItem } from "../../models/order-item.js";
import { Order } from "../../models/order.js";
import { Product } from "../../models/product.js";
import FindAllProductsUseCase from "../products/find-all-products-use-case.js";
import FindOrderByIdUseCase from "./find-order-by-id-use-case.js";

interface IProduct {
  id: string;
  name: string;
  price: string;
  stock: number;
}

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

export default class CreateNewOrderUseCase {
  async execute(payload: CreateOrderPayload) {
    const quantityByProductsId = new Map<string, number>();
    const productIdsInCartOrder: string[] = [];

    payload.data.forEach(({ productId, quantity }) => {
      quantityByProductsId.set(productId, quantity);
      productIdsInCartOrder.push(productId);
    });

    return await database.transaction(async (transaction) => {
      const findAllProductsUseCase = new FindAllProductsUseCase();
      const productsList = await findAllProductsUseCase.execute({
        where: { id: [...productIdsInCartOrder].sort() },
        order: [["id", "ASC"]],
        lock: true,
        transaction
      });

      const productByIdMap = new Map<string, Product>(productsList.map((product) => [product.id, product]));
      const missingProducts = productIdsInCartOrder.filter(productId => !productByIdMap.has(productId));

      if (missingProducts.length >= 1 && missingProducts) {
        console.error("Produtos não encontrado: " + missingProducts)
        throw new NotFoundError("Produtos não encontrado: " + missingProducts)
      }

      const reservedProducts: { product: Product, quantity: number }[] = [];
      const insufficientProductNames: string[] = [];

      productIdsInCartOrder.forEach((productId) => {
        const quantity = quantityByProductsId.get(productId);
        const productInStock = productByIdMap.get(productId);

        if (!productInStock || quantity === undefined) throw new NotFoundError(`Produto não encontrado: ${productId}.`);
        if (productInStock.stock < quantity) insufficientProductNames.push(productInStock.name);

        reservedProducts.push({ product: productInStock, quantity });
      })

      if (insufficientProductNames.length > 0) {
        console.error("É PRA LANÇAR O ERRO")
        throw new InsufficientStockError("Estoque zerado para os produtos: " + insufficientProductNames);
      }

      let totalInCents = 0;

      reservedProducts.forEach(({ product, quantity }) => { totalInCents += decimalToCents(product.price) * quantity });

      const order = await Order.create({ total: centsToDecimal(totalInCents) }, { transaction });

      await OrderItem.bulkCreate(
        reservedProducts.map((item) => ({
          orderId: order.id,
          productId: item.product.id,
          quantity: item.quantity,
          unitPrice: item.product.price,
        })),
        { transaction },
      );

      for (const { product, quantity } of reservedProducts) {
        product.stock -= quantity;
        await product.save({ transaction });
      }

      const findOrderByIdUseCase = new FindOrderByIdUseCase();
      const createdOrder = await findOrderByIdUseCase.execute(order.id, {
        include: [{ model: OrderItem, include: [{ model: Product, attributes: ["id", "name"] }] }],
        order: [[OrderItem, "createdAt", "ASC"]],
        transaction,
      })

      if (!createdOrder) throw new NotFoundError("Pedido não encontrado.");

      return createdOrder;
    })

  }
}
