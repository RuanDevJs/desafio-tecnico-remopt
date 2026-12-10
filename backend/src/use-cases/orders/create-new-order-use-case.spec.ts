import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { InsufficientStockError } from "../../errors/insufficient-stock-error.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Order, OrderItem, Product } from "../../models/index.js";
import CreateNewOrderUseCase from "./create-new-order-use-case.js";

async function createProduct(
  productIds: string[],
  values: { price: string; stock: number },
) {
  const product = await Product.create({
    name: `PRODUTO PEDIDO ${randomUUID()}`,
    price: values.price,
    stock: values.stock,
  });
  productIds.push(product.id);
  return product;
}

async function cleanup(productIds: string[]) {
  if (productIds.length === 0) return;

  const items = await OrderItem.findAll({ where: { productId: productIds } });
  const orderIds = [...new Set(items.map((item) => item.orderId))];

  if (orderIds.length > 0) {
    await OrderItem.destroy({ where: { orderId: orderIds } });
    await Order.destroy({ where: { id: orderIds } });
  }

  await Product.destroy({ where: { id: productIds } });
  productIds.length = 0;
}

function getOrderItemsFromOrder(order: Order) {
  const plain = order.get({ plain: true }) as { OrderItems?: Array<{ productId: string; quantity: number; unitPrice: string }>; };
  return plain.OrderItems ?? [];
}

describe("CreateNewOrderUseCase", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should create the order with the database price and decrease the stock", async () => {
    const firstProduct = await createProduct(productIds, { price: "0.10", stock: 5 });
    const secondProduct = await createProduct(productIds, { price: "0.20", stock: 4 });

    const order = await new CreateNewOrderUseCase().execute({
      data: [
        { productId: firstProduct.id, quantity: 1 },
        { productId: secondProduct.id, quantity: 1 },
      ],
    });

    expect(order.id).toEqual(expect.any(String));
    expect(order.total).toBe("0.30");

    const ordersItems = getOrderItemsFromOrder(order);
    expect(ordersItems).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: firstProduct.id, quantity: 1, unitPrice: "0.10" }),
        expect.objectContaining({ productId: secondProduct.id, quantity: 1, unitPrice: "0.20" }),
      ]),
    );

    const persistedFirstProduct = await Product.findByPk(firstProduct.id);
    const persistedSecondProduct = await Product.findByPk(secondProduct.id);

    expect(persistedFirstProduct?.stock).toBe(4);
    expect(persistedSecondProduct?.stock).toBe(3);

    const persistedOrderItems = await OrderItem.findAll({ where: { orderId: order.id } });
    expect(persistedOrderItems).toHaveLength(2);
  });

  it("should reject the whole order when one product has no stock and change nothing", async () => {
    const availableProduct = await createProduct(productIds, { price: "10.00", stock: 5 });
    const soldOutProduct = await createProduct(productIds, { price: "3.00", stock: 0 });

    const execute = new CreateNewOrderUseCase().execute({
      data: [
        { productId: availableProduct.id, quantity: 2 },
        { productId: soldOutProduct.id, quantity: 1 },
      ],
    });

    await expect(execute).rejects.toThrow(InsufficientStockError);

    const availableAfter = await Product.findByPk(availableProduct.id);
    const soldOutAfter = await Product.findByPk(soldOutProduct.id);

    expect(availableAfter?.stock).toBe(5);
    expect(soldOutAfter?.stock).toBe(0);

    const orderItem = await OrderItem.count({ where: { productId: [availableAfter?.id, soldOutProduct.id] } });
    expect(orderItem).toBe(0);
  });

  it("should throw NotFoundError when a product does not exist and change nothing", async () => {
    const availableProduct = await createProduct(productIds, { price: "4.00", stock: 8 });
    const missingId = randomUUID();

    const execute = new CreateNewOrderUseCase().execute({
      data: [
        { productId: availableProduct.id, quantity: 1 },
        { productId: missingId, quantity: 1 },
      ],
    });

    await expect(execute).rejects.toThrow(NotFoundError);
    await expect(execute).rejects.toThrow(missingId);

    const availableAfter = await Product.findByPk(availableProduct.id);
    expect(availableAfter?.stock).toBe(8);

    expect(execute).rejects.toThrow(NotFoundError)
    expect(await OrderItem.count({ where: { productId: availableProduct.id } })).toBe(0);
  });

  it("should let only one of two simultaneous purchases take the last unit", async () => {
    const newProduct = await createProduct(productIds, { price: "6.00", stock: 1 });
    const productPayload = { data: [{ productId: newProduct.id, quantity: 1 }] };

    const results = await Promise.allSettled([
      new CreateNewOrderUseCase().execute(productPayload),
      new CreateNewOrderUseCase().execute(productPayload),
    ]);

    const fulfilled = results.filter((result) => result.status === "fulfilled");
    const rejected = results.filter((result) => result.status === "rejected");

    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect(rejected[0]?.status === "rejected" && rejected[0].reason).toBeInstanceOf(InsufficientStockError);

    const persisted = await Product.findByPk(newProduct.id);
    expect(persisted?.stock).toBe(0);

    // Testando se somente um ORDER_ITEM foi criado!
    expect(await OrderItem.count({ where: { productId: newProduct.id } })).toBe(1);
  });
});

describe("POST /orders", () => {
  const productIds: string[] = [];

  afterEach(async () => {
    await cleanup(productIds);
  });

  it("should return 201 with the total and the unit price stored in the database", async () => {
    const first = await createProduct(productIds, { price: "0.10", stock: 5 });
    const second = await createProduct(productIds, { price: "0.20", stock: 4 });

    const response = await request(app).post("/orders").send({
      data: [
        { productId: first.id, quantity: 1 },
        { productId: second.id, quantity: 1 },
      ],
    });

    expect(response.status).toBe(201);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        total: "0.30",
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      }),
    );
    expect(response.body.data.OrderItems).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: first.id, quantity: 1, unitPrice: "0.10" }),
        expect.objectContaining({ productId: second.id, quantity: 1, unitPrice: "0.20" }),
      ]),
    );

    const persistedFirst = await Product.findByPk(first.id);
    const persistedSecond = await Product.findByPk(second.id);
    expect(persistedFirst?.stock).toBe(4);
    expect(persistedSecond?.stock).toBe(3);
  });

  it("should return 409 and keep the database unchanged when the stock is insufficient", async () => {
    const available = await createProduct(productIds, { price: "10.00", stock: 5 });
    const soldOut = await createProduct(productIds, { price: "3.00", stock: 0 });

    const response = await request(app).post("/orders").send({
      data: [
        { productId: available.id, quantity: 1 },
        { productId: soldOut.id, quantity: 1 },
      ],
    });

    expect(response.status).toBe(409);
    expect(response.body.message).toContain(soldOut.name);

    const availableAfter = await Product.findByPk(available.id);
    const soldOutAfter = await Product.findByPk(soldOut.id);
    expect(availableAfter?.stock).toBe(5);
    expect(soldOutAfter?.stock).toBe(0);
    expect(await OrderItem.count({ where: { productId: [available.id, soldOut.id] } })).toBe(0);
  });

  it("should return 400 when the cart is empty", async () => {
    const response = await request(app).post("/orders").send({ data: [] });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  it("should return 400 when the quantity is not positive", async () => {
    const response = await request(app).post("/orders").send({
      data: [{ productId: randomUUID(), quantity: 0 }],
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  it("should return 400 when the same product is repeated", async () => {
    const productId = randomUUID();
    const response = await request(app).post("/orders").send({
      data: [
        { productId, quantity: 1 },
        { productId, quantity: 2 },
      ],
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  it("should return 404 when the product does not exist", async () => {
    const missingId = randomUUID();
    const response = await request(app).post("/orders").send({
      data: [{ productId: missingId, quantity: 1 }],
    });

    expect(response.status).toBe(404);
    expect(response.body.message).toContain(missingId);
  });
});

