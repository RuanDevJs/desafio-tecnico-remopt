import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order, OrderItem, Product } from "../../models/index.js";
import CreateNewOrderUseCase from "./create-new-order-use-case.js";
import DeleteOrderUseCase from "./delete-order-use-case.js";

describe("DeleteOrderUseCase", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should delete the order and return the sold quantity to the stock", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    expect((await Product.findByPk(product.id))?.stock).toBe(2);

    await new DeleteOrderUseCase().execute(created.id);

    expect(await Order.findByPk(created.id)).toBeNull();
    expect(await OrderItem.count({ where: { orderId: created.id } })).toBe(0);
    expect((await Product.findByPk(product.id))?.stock).toBe(5);
  });

  it("should throw NotFoundError when the order does not exist", async () => {
    const execute = new DeleteOrderUseCase().execute(randomUUID());

    await expect(execute).rejects.toThrow(NotFoundError);
    await expect(execute).rejects.toThrow("Pedido não encontrado.");
  });
});

describe("DELETE /orders/:id", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return 204 and restore the stock", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 3 }],
    });

    const response = await request(app).delete(`/orders/${created.id}`);

    expect(response.status).toBe(204);
    expect(await Order.findByPk(created.id)).toBeNull();
    expect((await Product.findByPk(product.id))?.stock).toBe(5);
  });

  it("should return 404 when the order does not exist", async () => {
    const response = await request(app).delete(`/orders/${randomUUID()}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Pedido não encontrado." });
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).delete("/orders/nao-e-uuid");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do pedido inválido." });
  });
});

async function createProduct(productIds: string[]) {
  const product = await Product.create({
    name: `PRODUTO DELETE PEDIDO ${randomUUID()}`,
    price: "1.00",
    stock: 5,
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
