import { useQuery } from "@tanstack/react-query";

import { findAllOrders } from "@/services/orders/find-all-orders";
import { findAllProducts } from "@/services/products/find-all-products";

export default function useProducts() {
  const { data, isLoading, isFetched, isError } = useQuery({
    queryKey: ["find-all-products"],
    queryFn: async () => await findAllProducts(),
  });


  return { data, isLoading, isFetched, isError }
}

export function useOrders() {
  const { data, isLoading, isFetched, isError } = useQuery({
    queryKey: ["find-all-orders"],
    queryFn: async () => await findAllOrders(),
  });

  return { data, isLoading, isFetched, isError }
}
