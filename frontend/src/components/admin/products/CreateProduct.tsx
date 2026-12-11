"use client";

import { Add } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { colors } from "@/colors";
import FeedbackSnackbar, { type AdminFeedback } from "@/components/admin/FeedbackSnackbar";
import useAdminProducts from "@/hooks/useAdminProducts";
import type { ProductPayload } from "@/services/products/product-payload";

import { AdminSubheading } from "../SectionHeading";
import CreateProductDialog from "./CreateProductDialog";

export default function CreateProduct() {
  const { createProductMutation } = useAdminProducts();
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<AdminFeedback | null>(null);

  async function handleSubmit(payload: ProductPayload) {
    await createProductMutation.mutateAsync(payload);
    setOpen(false);
    setFeedback({ message: "Produto cadastrado com sucesso.", severity: "success" });
  }

  return (
    <Box component="section" role="tabpanel" id="product-panel-cadastrar" aria-labelledby="product-tab-cadastrar">
      <AdminSubheading
        title="Cadastrar um novo produto"
        description="Informe o nome, a quantidade inicial em estoque e o preço de venda."
        badge={null}
      />

      <Box sx={{ border: `1px solid ${colors.ink}`, maxWidth: 720, mt: 3, p: { xs: 2.5, sm: 4 } }}>
        <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 800, letterSpacing: "0.14em" }}>
          NOVO ITEM DO CATÁLOGO
        </Typography>
        <Typography sx={{ fontSize: 16, maxWidth: 460, mt: 1.5 }}>
          O produto entra no catálogo assim que o cadastro é concluído.
        </Typography>
        <Button
          type="button"
          variant="outlined"
          endIcon={<Add />}
          onClick={() => setOpen(true)}
          sx={{
            borderColor: colors.ink,
            borderWidth: 2,
            boxShadow: "4px 4px 0px rgba(0,0,0,100%)",
            color: colors.ink,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.08em",
            mt: 3,
            px: 2,
            py: 1.25,
            transition: "0.12s ease-in-out",
            ":hover": {
              background: colors.mint,
              boxShadow: "6px 6px 0px rgba(0,0,0,100%)",
              transform: "translate3d(-1px,-1px,0)",
            },
          }}
        >
          Cadastrar um novo produto
        </Button>
      </Box>

      <CreateProductDialog
        open={open}
        pending={createProductMutation.isPending}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
      />
      <FeedbackSnackbar feedback={feedback} onClose={() => setFeedback(null)} />
    </Box>
  );
}
