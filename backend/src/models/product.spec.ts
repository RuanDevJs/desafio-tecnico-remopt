import { randomUUID } from "node:crypto";
import { DatabaseError } from "sequelize";
import { describe, expect, it } from "vitest";
import { Product } from "./product.js";

describe("products stock check", () => {
  it("rejects a negative stock in the database", async () => {
    const name = `ESTOQUE NEGATIVO ${randomUUID()}`;

    try {
      await expect(
        Product.create({ name, price: "1.00", stock: -1 }),
      ).rejects.toBeInstanceOf(DatabaseError);

      expect(await Product.count({ where: { name } })).toBe(0);
    } finally {
      await Product.destroy({ where: { name } });
    }
  });
});
