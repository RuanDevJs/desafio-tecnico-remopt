import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";

import { findAllProducts } from "@/services/products/find-all-products";

export default function useProducts() {
  const searchQuery = useSearchParams();
  const name = searchQuery.get("name");

  const { data, isLoading, isFetched, isError } = useQuery({
    queryKey: ["find-all-products", name],
    queryFn: async () => name ? await findAllProducts(name) : await findAllProducts(),
    staleTime: 0,
  });


  return { data, isLoading, isFetched, isError }
}

