import { randomUUID } from "node:crypto";
import { expect, test, should, it, describe, afterEach } from "vitest";
import app from "../../app.js";
import request from "supertest";
import { Product } from "../../models/product.js";
import FindAllProductsUseCase from "./find-all-products-use-case.js";

interface IProductResponse {
  data: Product[];
}

describe("FindAllProductsUseCase", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  it("should list every product ordered by name", async () => {
    const token = randomUUID();
    const later = await Product.create({
      name: `ZZZ LISTA ${token}`,
      price: "1.00",
      stock: 1,
    });
    const earlier = await Product.create({
      name: `AAA LISTA ${token}`,
      price: "2.00",
      stock: 2,
    });
    createdIds.push(later.id, earlier.id);

    const products = await new FindAllProductsUseCase().execute();
    const names = products.map((product) => product.name);

    expect(names.indexOf(earlier.name)).toBeGreaterThanOrEqual(0);
    expect(names.indexOf(later.name)).toBeGreaterThan(names.indexOf(earlier.name));
    expect(products.find((product) => product.id === earlier.id)?.price).toBe("2.00");
    expect(products.find((product) => product.id === later.id)?.stock).toBe(1);
  });
});

describe("Find All Products Use Case", () => {
  it("should be able to list all products", async () => {
    const response = await (await request(app).get("/products")).body as IProductResponse;
    expect(response).toHaveProperty("data")
    expect(response.data.length).greaterThan(0);
    expect(response.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          name: expect.any(String),
          id: expect.any(String),
          price: expect.any(String),
          stock: expect.any(Number),
          createdAt: expect.any(String),
          updatedAt: expect.any(String),
        }),
      ]),
    );
  });

  it("should be able to search by query name", async () => {
    const response = await (await request(app).get("/products?name=Coca")).body as IProductResponse;
    expect(response).toHaveProperty("data")
    expect(response.data.length).greaterThan(0);
    expect(response.data).toEqual([
      expect.objectContaining({
        name: expect.any(String),
        id: expect.any(String),
        price: expect.any(String),
        stock: expect.any(Number),
        createdAt: expect.any(String),
        updatedAt: expect.any(String)
      })
    ])
  });

  it("shoulb be not able to list all products", async () => {
    const response = await (await request(app).get("/products?name=Xbox360")).body as IProductResponse;
    expect(response).toHaveProperty("data")
    expect(response.data.length).toEqual(0);
  });
})
