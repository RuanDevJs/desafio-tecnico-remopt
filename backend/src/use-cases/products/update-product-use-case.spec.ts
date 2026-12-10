import { randomUUID } from "node:crypto";
import request from "supertest";
import { afterEach, describe, expect, it } from "vitest";
import app from "../../app.js";
import { NotFoundError } from "../../errors/not-found-error.js";
import { Product } from "../../models/product.js";
import UpdateProductUseCase from "./update-product-use-case.js";

describe("UpdateProductUseCase", () => {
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
      name: `PRODUTO UPDATE ${randomUUID()}`,
      price: "10.00",
      stock: 5,
    });
    createdIds.push(product.id);
    return product;
  }

  it("should update every provided field and persist the change", async () => {
    const created = await createProduct();
    const name = `PRODUTO ATUALIZADO ${randomUUID()}`;

    const updated = await new UpdateProductUseCase().execute(created.id, {
      name,
      price: 19.9,
      stock: 15,
    });

    expect(updated.id).toBe(created.id);
    expect(updated.name).toBe(name);
    expect(updated.price).toBe("19.90");
    expect(updated.stock).toBe(15);

    const persisted = await Product.findByPk(created.id);
    expect(persisted?.name).toBe(name);
    expect(persisted?.price).toBe("19.90");
    expect(persisted?.stock).toBe(15);
  });

  it("should update only the fields that were provided", async () => {
    const created = await createProduct();

    const updated = await new UpdateProductUseCase().execute(created.id, {
      name: undefined,
      price: undefined,
      stock: 1,
    });

    expect(updated.name).toBe(created.name);
    expect(updated.price).toBe("10.00");
    expect(updated.stock).toBe(1);
  });

  it("should throw NotFoundError when the product does not exist", async () => {
    const execute = new UpdateProductUseCase().execute(randomUUID(), {
      name: "PRODUTO INEXISTENTE",
      price: undefined,
      stock: undefined,
    });

    await expect(execute).rejects.toThrow(NotFoundError);
    await expect(execute).rejects.toThrow("Produto não encontrado.");
  });
});

describe("PATCH /products/:id", () => {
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
      name: `PRODUTO PATCH ${randomUUID()}`,
      price: "7.25",
      stock: 6,
    });
    createdIds.push(product.id);
    return product;
  }

  it("should return 200 and the updated product", async () => {
    const created = await createProduct();
    const name = `PRODUTO PATCH OK ${randomUUID()}`;

    const response = await request(app).patch(`/products/${created.id}`).send({
      name,
      price: 3.5,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.objectContaining({
        id: created.id,
        name,
        price: "3.50",
        stock: 6,
      }),
    );
  });

  it("should return 404 when the product does not exist", async () => {
    const response = await request(app).patch(`/products/${randomUUID()}`).send({ stock: 1 });

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ message: "Produto não encontrado." });
  });

  it("should return 400 when the id is not a uuid", async () => {
    const response = await request(app).patch("/products/nao-e-uuid").send({ stock: 1 });

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "ID do produto inválido." });
  });

  it("should return 400 when no field is sent", async () => {
    const created = await createProduct();

    const response = await request(app).patch(`/products/${created.id}`).send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "Informe ao menos um campo para atualizar." });
  });

  it("should return 400 when the payload is invalid", async () => {
    const created = await createProduct();

    const response = await request(app).patch(`/products/${created.id}`).send({
      name: "abc",
      price: 0,
      stock: -1,
    });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("message");
  });
});
