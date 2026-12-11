import { http } from "../http";
import { type ProductPayload, ProductPayloadSchema } from "./product-payload";

export async function updateProduct(id: string, payload: ProductPayload) {
  const data = ProductPayloadSchema.parse(payload);
  await http.patch(`/products/${id}`, data);
}
