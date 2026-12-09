import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";
import FindProductByIdUseCase from "./find-product-by-id-use-case.js";

describe("FindProductByIdUseCase", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  async function createProduct() {
    const product = await Product.create({
      name: `PRODUTO BUSCA ID ${randomUUID()}`,
      price: "12.90",
      stock: 4,
    });
    createdIds.push(product.id);
    return product;
  }

  it("should return the product when it exists", async () => {
    const created = await createProduct();

    const product = await new FindProductByIdUseCase().execute(created.id);

    expect(product.id).toBe(created.id);
    expect(product.name).toBe(created.name);
    expect(product.price).toBe("12.90");
    expect(product.stock).toBe(4);
  });

  it("should throw NotFoundError when the product does not exist", async () => {
    await expect(new FindProductByIdUseCase().execute(randomUUID())).rejects.toThrow(NotFoundError);
    await expect(new FindProductByIdUseCase().execute(randomUUID())).rejects.toThrow("Produto não encontrado.");
  });
});

describe("GET /products/:id", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  it("should return 200 and the product", async () => {
    const created = await Product.create({
      name: `PRODUTO GET ID ${randomUUID()}`,
      price: "8.00",
      stock: 2,
    });
    createdIds.push(created.id);

    const response = await request(app).get(`/products/${created.id}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: created.id,
        name: created.name,
        price: "8.00",
        stock: 2,
        createdAt: expect.any(String),
        updatedAt: expect.any(String),
      }),
    );
  });

  it("should return 404 when the product does not exist", async () => {
    const response = await request(app).get(`/products/${randomUUID()}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Produto não encontrado." });
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).get("/products/nao-e-uuid");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do produto inválido." });
  });
});
