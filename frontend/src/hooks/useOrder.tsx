import { useMutation, useQuery } from "@tanstack/react-query";

import { createNewOrder, type TypeCreateOrderPayload } from "@/services/products/create-new-order";

export default function useOrder() {
  const createOrderMutation = useMutation({
    mutationKey: ["create-new-order"],
    mutationFn: async (payload: TypeCreateOrderPayload) => await createNewOrder(payload),
  });

  return { createOrderMutation }
}
