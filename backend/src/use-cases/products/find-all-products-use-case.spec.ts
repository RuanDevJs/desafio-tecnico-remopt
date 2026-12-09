import { expect, test, should, it, describe, } from "vitest";
import app from "../../app.js";
import request from "supertest";
import type { Product } from "../../models/product.js";

interface IProductResponse {
  data: Product[];
}

describe("Find All Products Use Case", () => {
  it("should be able to list all products", async () => {
    const response = await (await request(app).get("/products")).body as IProductResponse;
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
