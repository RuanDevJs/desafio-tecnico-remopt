import { useMutation, useQuery } from "@tanstack/react-query";

import { findAllOrders } from "@/services/orders/find-all-orders";
import { createNewOrder, type TypeCreateOrderPayload } from "@/services/products/create-new-order";

export default function useOrder() {
  const createOrderMutation = useMutation({
    mutationKey: ["create-new-order"],
    mutationFn: async (payload: TypeCreateOrderPayload) => await createNewOrder(payload),
  });


  const findAllOrdersQuery = useQuery({
    queryKey: ["find-all-orders"],
    queryFn: async () => await findAllOrders(),
  });


  return { createOrderMutation, findAllOrdersQuery }
}
