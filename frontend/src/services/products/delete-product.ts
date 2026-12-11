import { http } from "../http";

export async function deleteProduct(id: string) {
  await http.delete(`/products/${id}`);
}
