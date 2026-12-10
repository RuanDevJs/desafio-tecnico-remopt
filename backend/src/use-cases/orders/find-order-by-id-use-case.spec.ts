import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order, OrderItem, Product } from "../../models/index.js";
import CreateNewOrderUseCase from "./create-new-order-use-case.js";
import FindOrderByIdUseCase from "./find-order-by-id-use-case.js";

describe("FindOrderByIdUseCase", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return the order with its items", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 2 }],
    });

    const order = await new FindOrderByIdUseCase().execute(created.id);
    const plain = order.get({ plain: true }) as { total: string; OrderItems: Array<{ quantity: number; unitPrice: string }> };

    expect(order.id).toBe(created.id);
    expect(plain.total).toBe("8.00");
    expect(plain.OrderItems).toEqual([
      expect.objectContaining({ productId: product.id, quantity: 2, unitPrice: "4.00" }),
    ]);
  });

  it("should throw NotFoundError when the order does not exist", async () => {
    const execute = new FindOrderByIdUseCase().execute(randomUUID());

    await expect(execute).rejects.toThrow(NotFoundError);
    await expect(execute).rejects.toThrow("Pedido não encontrado.");
  });
});

describe("GET /orders/:id", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return 200 and the order", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 1 }],
    });

    const response = await request(app).get(`/orders/${created.id}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: created.id,
        total: "4.00",
        createdAt: expect.any(String),
      }),
    );
    expect(response.body.data.OrderItems).toEqual([
      expect.objectContaining({ quantity: 1, unitPrice: "4.00" }),
    ]);
  });

  it("should return 404 when the order does not exist", async () => {
    const response = await request(app).get(`/orders/${randomUUID()}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Pedido não encontrado." });
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).get("/orders/nao-e-uuid");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do pedido inválido." });
  });
});

async function createProduct(productIds: string[]) {
  const product = await Product.create({
    name: `PRODUTO PEDIDO ID ${randomUUID()}`,
    price: "4.00",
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
