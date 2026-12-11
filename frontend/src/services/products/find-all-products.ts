import type { FindAllProductsResponse } from "@/types/product";

import { http } from "../http";

export async function findAllProducts(searchQuery?: string) {
  if (searchQuery && searchQuery.length) {
    return (await http.get("/products", { params: { name: searchQuery } })).data as FindAllProductsResponse;
  }

  return (await http.get("/products")).data as FindAllProductsResponse;
}