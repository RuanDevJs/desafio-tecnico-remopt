import { http } from "../http";
import { type ProductPayload, ProductPayloadSchema } from "./product-payload";

export async function createProduct(payload: ProductPayload) {
  const data = ProductPayloadSchema.parse(payload);
  await http.post("/products", data);
}
