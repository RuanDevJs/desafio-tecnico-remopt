import type { FindAllProductsResponse } from "@/types/product";

import { http } from "../http";

export async function findAllProducts() { return (await http.get("/products")).data as FindAllProductsResponse }