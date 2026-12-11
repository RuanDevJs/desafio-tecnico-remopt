"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import FeedbackSnackbar, { type AdminFeedback } from "@/components/admin/FeedbackSnackbar";
import useAdminProducts from "@/hooks/useAdminProducts";
import type { ProductPayload } from "@/services/products/product-payload";
import type { Product } from "@/types/product";

import { AdminSubheading } from "../SectionHeading";
import EditProductCard from "./EditProductCard";
import EditProductDialog from "./EditProductDialog";

const skeletonCards = Array.from({ length: 6 }, (_, index) => index);

export default function EditProduct() {
  const { productsQuery, updateProductMutation, deleteProductMutation } = useAdminProducts();
  const { data, isLoading, isError } = productsQuery;
  const products = data?.data ?? [];
  const [selected, setSelected] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<AdminFeedback | null>(null);
  const badge = products.length > 0 ? `${products.length} ${products.length === 1 ? "PRODUTO" : "PRODUTOS"}` : null;

  async function handleSubmit(payload: ProductPayload) {
    if (!selected) {
      return;
    }

    await updateProductMutation.mutateAsync({ id: selected.id, payload });
    setOpen(false);
    setFeedback({ message: "Alterações salvas.", severity: "success" });
  }

  async function handleDelete() {
    if (!selected) {
      return;
    }

    await deleteProductMutation.mutateAsync(selected.id);
    setOpen(false);
    setFeedback({ message: "Produto apagado.", severity: "success" });
  }

  return (
    <Box component="section" role="tabpanel" id="product-panel-alterar" aria-labelledby="product-tab-alterar">
      <AdminSubheading
        title="Alterar produto"
        description="Selecione um produto para editar o nome, o estoque ou o preço."
        badge={isLoading || isError ? null : badge}
      />

      <Box sx={{ mt: 3 }}>
        {isLoading ? (
          <Grid container spacing={3}>
            {skeletonCards.map((card) => (
              <Grid key={card} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Skeleton variant="rectangular" width="100%" height={230} />
              </Grid>
            ))}
          </Grid>
        ) : isError ? (
          <Typography>Não foi possível carregar os produtos.</Typography>
        ) : products.length === 0 ? (
          <Typography>Nenhum produto cadastrado. Use a aba de cadastro para incluir o primeiro item.</Typography>
        ) : (
          <Grid container spacing={3}>
            {products.map((product, index) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <EditProductCard
                  product={product}
                  index={index}
                  total={products.length}
                  onSelect={(next) => {
                    setSelected(next);
                    setOpen(true);
                  }}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <EditProductDialog
        open={open}
        product={selected}
        pending={updateProductMutation.isPending}
        deleting={deleteProductMutation.isPending}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
      />
      <FeedbackSnackbar feedback={feedback} onClose={() => setFeedback(null)} />
    </Box>
  );
}
