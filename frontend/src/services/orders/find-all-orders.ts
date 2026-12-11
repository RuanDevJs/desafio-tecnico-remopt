import type { FindAllOrdersResponse } from "@/types/order";

import { http } from "../http";

export async function findAllOrders() {
  return (await http.get("/orders")).data as FindAllOrdersResponse
}
