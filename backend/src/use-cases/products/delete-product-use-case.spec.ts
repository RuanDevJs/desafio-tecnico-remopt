import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";
import DeleteProductUseCase from "./delete-product-use-case.js";

describe("DeleteProductUseCase", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  it("should delete the product from the database", async () => {
    const created = await Product.create({
      name: `PRODUTO DELETE ${randomUUID()}`,
      price: "2.00",
      stock: 3,
    });
    createdIds.push(created.id);

    await new DeleteProductUseCase().execute(created.id);

    const persisted = await Product.findByPk(created.id);
    expect(persisted).toBeNull();
  });

  it("should throw NotFoundError when the product does not exist", async () => {
    await expect(new DeleteProductUseCase().execute(randomUUID())).rejects.toThrow(NotFoundError);
    await expect(new DeleteProductUseCase().execute(randomUUID())).rejects.toThrow("Produto não encontrado.");
  });
});

describe("DELETE /products/:id", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  it("should return 204 and remove the product", async () => {
    const created = await Product.create({
      name: `PRODUTO DELETE HTTP ${randomUUID()}`,
      price: "6.00",
      stock: 1,
    });
    createdIds.push(created.id);

    const response = await request(app).delete(`/products/${created.id}`);

    expect(response.status).toBe(204);
    expect(response.body).toEqual({});

    const persisted = await Product.findByPk(created.id);
    expect(persisted).toBeNull();
  });

  it("should return 404 when the product does not exist", async () => {
    const response = await request(app).delete(`/products/${randomUUID()}`);

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Produto não encontrado." });
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).delete("/products/nao-e-uuid");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do produto inválido." });
  });
});
