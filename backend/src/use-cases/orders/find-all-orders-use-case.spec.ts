import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { Order, OrderItem, Product } from "../../models/index.js";
import CreateNewOrderUseCase from "./create-new-order-use-case.js";
import FindAllOrdersUseCase from "./find-all-orders-use-case.js";

describe("FindAllOrdersUseCase", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should list the order with its date, total and items", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 2 }],
    });

    const orders = await new FindAllOrdersUseCase().execute();
    const found = orders.find((order) => order.id === created.id);
    const plain = found?.get({ plain: true }) as { total?: string; createdAt?: Date; OrderItems?: unknown[] } | undefined;

    expect(found).toBeDefined();
    expect(plain?.total).toBe("21.80");
    expect(plain?.createdAt).toEqual(expect.any(Date));
    expect(plain?.OrderItems).toEqual([
      expect.objectContaining({ productId: product.id, quantity: 2, unitPrice: "10.90" }),
    ]);
  });
});

describe("GET /orders", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return 200 and the purchase history", async () => {
    const product = await createProduct(productIds);
    const created = await new CreateNewOrderUseCase().execute({
      data: [{ productId: product.id, quantity: 1 }],
    });

    const response = await request(app).get("/orders");
    const found = response.body.data.find((order: { id: string }) => order.id === created.id);

    expect(response.status).toBe(200);
    expect(found).toEqual(
      expect.objectContaining({
        id: created.id,
        total: "10.90",
        createdAt: expect.any(String),
      }),
    );
    expect(found.OrderItems).toEqual([
      expect.objectContaining({ productId: product.id, quantity: 1, unitPrice: "10.90" }),
    ]);
  });
});

async function createProduct(productIds: string[]) {
  const product = await Product.create({
    name: `PRODUTO HISTORICO ${randomUUID()}`,
    price: "10.90",
    stock: 6,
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
