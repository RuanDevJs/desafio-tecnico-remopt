"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createProduct } from "@/services/products/create-product";
import { deleteProduct } from "@/services/products/delete-product";
import { findAllProducts } from "@/services/products/find-all-products";
import type { ProductPayload } from "@/services/products/product-payload";
import { updateProduct } from "@/services/products/update-product";

export default function useAdminProducts() {
  const queryClient = useQueryClient();

  const productsQuery = useQuery({
    queryKey: ["find-all-products", null],
    queryFn: () => findAllProducts(),
    staleTime: 0,
  });

  function refreshProducts() {
    return queryClient.invalidateQueries({ queryKey: ["find-all-products"] });
  }

  const createProductMutation = useMutation({
    mutationKey: ["create-product"],
    mutationFn: (payload: ProductPayload) => createProduct(payload),
    onSuccess: () => refreshProducts(),
  });

  const updateProductMutation = useMutation({
    mutationKey: ["update-product"],
    mutationFn: ({ id, payload }: { id: string; payload: ProductPayload }) => updateProduct(id, payload),
    onSuccess: () => refreshProducts(),
  });

  const deleteProductMutation = useMutation({
    mutationKey: ["delete-product"],
    mutationFn: (id: string) => deleteProduct(id),
    onSuccess: () => refreshProducts(),
  });

  return { productsQuery, createProductMutation, updateProductMutation, deleteProductMutation };
}
