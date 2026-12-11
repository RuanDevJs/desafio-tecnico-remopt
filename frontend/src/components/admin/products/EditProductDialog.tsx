"use client";

import { DeleteOutlined } from "@mui/icons-material";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { type SubmitEvent, useState } from "react";

import { colors } from "@/colors";
import AdminDialog from "@/components/admin/AdminDialog";
import { apiErrorMessage } from "@/components/admin/api-error";
import FormActions from "@/components/admin/FormActions";
import type { ProductPayload } from "@/services/products/product-payload";
import type { Product } from "@/types/product";

import DeleteProductDialog from "./DeleteProductDialog";
import {
  emptyProductForm,
  formatPriceInput,
  formatStoredPrice,
  parsePriceInput,
  type ProductFormErrors,
  type ProductFormValues,
  sameProductValues,
  validateProductForm,
} from "./product-form";
import ProductFormFields from "./ProductFormFields";

const labels = {
  name: "Nome do produto",
  price: "Preço",
  stock: "Quantidade em estoque",
};

type EditProductDialogProps = {
  open: boolean;
  product: Product | null;
  pending: boolean;
  deleting: boolean;
  onClose: () => void;
  onSubmit: (payload: ProductPayload) => Promise<unknown>;
  onDelete: () => Promise<unknown>;
};

export default function EditProductDialog({
  open,
  product,
  pending,
  deleting,
  onClose,
  onSubmit,
  onDelete,
}: EditProductDialogProps) {
  const [synced, setSynced] = useState<{ open: boolean; productId: string | null }>({ open: false, productId: null });
  const [values, setValues] = useState<ProductFormValues>(emptyProductForm);
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const busy = pending || deleting;

  if (open && product && (!synced.open || synced.productId !== product.id)) {
    setSynced({ open: true, productId: product.id });
    setValues({
      name: product.name,
      price: formatStoredPrice(product.price),
      stock: String(product.stock),
    });
    setErrors({});
    setFormError(null);
  } else if (!open && synced.open) {
    setSynced({ open: false, productId: synced.productId });
    setConfirmOpen(false);
  }

  function requestClose() {
    if (busy || confirmOpen) {
      return;
    }

    onClose();
  }

  function handleChange(field: keyof ProductFormValues, value: string) {
    const nextValue =
      field === "stock"
        ? value.replace(/\D/g, "").slice(0, 9)
        : field === "price"
          ? value.replace(/[^\d,.]/g, "").slice(0, 12)
          : value;

    setValues((current) => ({ ...current, [field]: nextValue }));
    setFormError(null);
    setErrors((current) => {
      if (current[field] === undefined) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handlePriceBlur() {
    const parsed = parsePriceInput(values.price);

    if (parsed === null) {
      return;
    }

    setValues((current) => ({ ...current, price: formatPriceInput(parsed) }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit();
  }

  async function submit() {
    if (!product) {
      return;
    }

    const result = validateProductForm(values);

    if (!result.ok) {
      setErrors(result.errors);
      setFormError(null);
      return;
    }

    if (sameProductValues(product, result.payload)) {
      onClose();
      return;
    }

    setErrors({});

    try {
      await onSubmit(result.payload);
    } catch (error) {
      setFormError(apiErrorMessage(error, "Não foi possível salvar as alterações."));
    }
  }

  return (
    <AdminDialog
      open={open}
      title="Alterar produto"
      titleId="edit-product-title"
      closeDisabled={busy}
      concealed={confirmOpen}
      onClose={requestClose}
      corner={
        <Button
          type="button"
          disabled={busy || product === null}
          onClick={() => setConfirmOpen(true)}
          startIcon={<DeleteOutlined sx={{ fontSize: 13 }} />}
          sx={{
            position: "absolute",
            top: "15px",
            right: "12%",
            color: colors.muted,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.01em",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "transparent",
              color: colors.ink,
            },
          }}
        >
          <span>Apagar</span>
        </Button>
      }
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box sx={{ px: 2.5, py: 3 }}>
          {product ? (
            <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", mb: 2 }}>
              {product.name}
            </Typography>
          ) : null}
          {formError ? (
            <Alert severity="error" variant="outlined" sx={{ borderRadius: 0, mb: 2 }}>
              {formError}
            </Alert>
          ) : null}
          <ProductFormFields
            idPrefix="edit-product"
            values={values}
            errors={errors}
            disabled={busy || product === null}
            labels={labels}
            autoFocusName={open}
            onChange={handleChange}
            onPriceBlur={handlePriceBlur}
          />
        </Box>
        <Box sx={{ borderTop: `1px solid ${colors.ink}`, px: 2.5, py: 2 }}>
          <FormActions
            pending={pending || deleting}
            submitLabel="Salvar"
            pendingLabel={deleting && !pending ? "Aguarde" : "Salvando"}
            onCancel={requestClose}
          />
        </Box>
      </Box>
      <DeleteProductDialog
        open={confirmOpen && product !== null}
        product={product}
        pending={deleting}
        onClose={() => setConfirmOpen(false)}
        onConfirm={onDelete}
      />
    </AdminDialog>
  );
}
