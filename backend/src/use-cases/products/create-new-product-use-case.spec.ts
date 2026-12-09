import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { Product } from "../../models/product.js";
import CreateNewProductUseCase from "./create-new-product-use-case.js";
import type { CreateProductPayload } from "./product-payload.js";

const payload: CreateProductPayload = {
  name: "PRODUTO CRIADO PELO TESTE",
  price: 5.5,
  stock: 10,
};

describe("Create New Product UseCase", () => {
  let createdId: string | undefined;

  afterEach(async () => {
    if (createdId) {
      await Product.destroy({ where: { id: createdId } });
      createdId = undefined;
    }
  });

  it("should create a product and persist it in the database", async () => {
    const product = await new CreateNewProductUseCase().execute(payload);
    createdId = product.id;

    expect(product.id).toEqual(expect.any(String));
    expect(product.name).toBe(payload.name);
    expect(product.price).toBe("5.50");
    expect(product.stock).toBe(payload.stock);

    const persisted = await Product.findByPk(product.id);
    expect(persisted).not.toBeNull();
    expect(persisted?.name).toBe(payload.name);
    expect(persisted?.price).toBe("5.50");
    expect(persisted?.stock).toBe(payload.stock);
  });
});

describe("POST /products", () => {
  let createdId: string | undefined;

  afterEach(async () => {
    if (createdId) {
      await Product.destroy({ where: { id: createdId } });
      createdId = undefined;
    }
  });

  it("should return 201 and the created product", async () => {
    const response = await request(app).post("/products").send(payload);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("data");

    createdId = response.body.data.id;

    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: payload.name,
        price: "5.50",
        stock: payload.stock,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      }),
    );
  });

  it("should return 400 when the name is too short", async () => {
    const response = await request(app).post("/products").send({
      name: "abc",
      price: 5.5,
      stock: 10,
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  it("should return 400 when stock is negative", async () => {
    const response = await request(app).post("/products").send({
      name: "PRODUTO INVALIDO",
      price: 5.5,
      stock: -1,
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });

  it("should return 400 when price is not positive", async () => {
    const response = await request(app).post("/products").send({
      name: "PRODUTO INVALIDO",
      price: 0,
      stock: 10,
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });
});
