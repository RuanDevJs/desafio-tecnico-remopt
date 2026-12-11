import { useQuery } from "@tanstack/react-query";

import { findAllProducts } from "@/services/products/find-all-products";

export default function useProducts() {
  const { data, isLoading, isFetched, isError } = useQuery({
    queryKey: ["find-all-products"],
    queryFn: async () => await findAllProducts(),
  });


  return { data, isLoading, isFetched, isError }
}
