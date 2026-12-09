import { randomUUID } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { Product } from "../../models/product.js";
import FindProductsByNameUseCase from "./find-products-by-name-use-case.js";

describe("FindProductsByNameUseCase", () => {
  const createdIds: string[] = [];

  afterEach(async () => {
    if (createdIds.length === 0) {
      return;
    }

    await Product.destroy({ where: { id: createdIds } });
    createdIds.length = 0;
  });

  async function createProduct(name: string, price: string, stock: number) {
    const product = await Product.create({ name, price, stock });
    createdIds.push(product.id);
    return product;
  }

  it("should find products by a case-insensitive partial name and order them by name", async () => {
    const token = randomUUID();
    const second = await createProduct(`ZZZ BUSCA ${token}`, "3.00", 1);
    const first = await createProduct(`AAA BUSCA ${token}`, "4.50", 2);
    await createProduct(`OUTRO PRODUTO ${randomUUID()}`, "1.00", 9);

    const products = await new FindProductsByNameUseCase().execute(`busca ${token}`);

    expect(products.map((product) => product.id)).toEqual([first.id, second.id]);
    expect(products[0]?.price).toBe("4.50");
    expect(products[1]?.stock).toBe(1);
  });

  it("should return an empty list when no product matches the name", async () => {
    const products = await new FindProductsByNameUseCase().execute(`inexistente-${randomUUID()}`);

    expect(products).toEqual([]);
  });
});
