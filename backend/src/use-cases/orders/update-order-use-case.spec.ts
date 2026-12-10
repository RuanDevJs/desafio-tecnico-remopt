import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { InsufficientStockError } from "../../errors/insufficient-stock-error.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order, OrderItem, Product } from "../../models/index.js";
import CreateNewOrderUseCase from "./create-new-order-use-case.js";
import UpdateOrderUseCase from "./update-order-use-case.js";

describe("UpdateOrderUseCase", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should replace the quantity and adjust the stock", async () => {
    const product = await createProduct(productIds, 5);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    const updated = await new UpdateOrderUseCase().execute(created.id, {
      data: [{ productId: product.id, quantity: 1 }],
    });
    const plain = updated.get({ plain: true }) as {
      total: string;
      OrderItems: Array<{ quantity: number; unitPrice: string }>;
    };

    expect(plain.total).toBe("2.50");
    expect(plain.OrderItems).toEqual([
      expect.objectContaining({ productId: product.id, quantity: 1, unitPrice: "2.50" }),
    ]);

    const persisted = await Product.findByPk(product.id);
    expect(persisted?.stock).toBe(4);
  });

  it("should keep the order and the stock when the new quantity does not fit", async () => {
    const product = await createProduct(productIds, 5);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    const execute = new UpdateOrderUseCase().execute(created.id, {
      data: [{ productId: product.id, quantity: 9 }],
    });

    await expect(execute).rejects.toThrow(InsufficientStockError);
    await expect(execute).rejects.toThrow(product.name);

    const persisted = await Product.findByPk(product.id);
    const items = await OrderItem.findAll({ where: { orderId: created.id } });
    expect(persisted?.stock).toBe(2);
    expect(items).toHaveLength(1);
    expect(items[0]?.quantity).toBe(3);
  });

  it("should throw NotFoundError when the order does not exist", async () => {
    const product = await createProduct(productIds, 5);
    const execute = new UpdateOrderUseCase().execute(randomUUID(), {
      data: [{ productId: product.id, quantity: 1 }],
    });

    await expect(execute).rejects.toThrow(NotFoundError);
    await expect(execute).rejects.toThrow("Pedido não encontrado.");
    expect((await Product.findByPk(product.id))?.stock).toBe(5);
  });
});

describe("PATCH /orders/:id", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return 200 and the updated order", async () => {
    const product = await createProduct(productIds, 5);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    const response = await request(app).patch(`/orders/${created.id}`).send({
      data: [{ productId: product.id, quantity: 1 }],
    });

    expect(response.status).toBe(200);
    expect(response.body.data.total).toBe("2.50");
    expect(response.body.data.OrderItems).toEqual([
      expect.objectContaining({ quantity: 1, unitPrice: "2.50" }),
    ]);
    expect((await Product.findByPk(product.id))?.stock).toBe(4);
  });

  it("should return 409 and keep the previous sale when the stock is insufficient", async () => {
    const product = await createProduct(productIds, 5);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    const response = await request(app).patch(`/orders/${created.id}`).send({
      data: [{ productId: product.id, quantity: 9 }],
    });

    expect(response.status).toBe(409);
    expect(response.body.message).toContain(product.name);
    expect((await Product.findByPk(product.id))?.stock).toBe(2);
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).patch("/orders/nao-e-uuid").send({
      data: [{ productId: randomUUID(), quantity: 1 }],
    });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do pedido inválido." });
  });
});

async function createProduct(productIds: string[], stock: number) {
  const product = await Product.create({
    name: `PRODUTO UPDATE PEDIDO ${randomUUID()}`,
    price: "2.50",
    stock,
  });
  productIds.push(product.id);
  return product;
}

async function cleanup(productIds: string[]) {
  if (productIds.length === 0) {
    return;
  }

  const items = await OrderItem.findAll({ where: { productId: productIds } });
  const orderIds = [...new Set(items.map((item) => item.orderId))];

  if (orderIds.length > 0) {
    await OrderItem.destroy({ where: { orderId: orderIds } });
    await Order.destroy({ where: { id: orderIds } });
  }

  await Product.destroy({ where: { id: productIds } });
  productIds.length = 0;
}
