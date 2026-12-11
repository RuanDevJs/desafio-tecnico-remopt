"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import { type SubmitEvent, useState } from "react";

import { colors } from "@/colors";
import AdminDialog from "@/components/admin/AdminDialog";
import { apiErrorMessage } from "@/components/admin/api-error";
import FormActions from "@/components/admin/FormActions";
import type { ProductPayload } from "@/services/products/product-payload";

import {
  emptyProductForm,
  formatPriceInput,
  parsePriceInput,
  type ProductFormErrors,
  type ProductFormValues,
  validateProductForm,
} from "./product-form";
import ProductFormFields from "./ProductFormFields";

const labels = {
  name: "Nome",
  price: "Preço",
  stock: "Quantidade",
};

type CreateProductDialogProps = {
  open: boolean;
  pending: boolean;
  onClose: () => void;
  onSubmit: (payload: ProductPayload) => Promise<unknown>;
};

export default function CreateProductDialog({ open, pending, onClose, onSubmit }: CreateProductDialogProps) {
  const [seenOpen, setSeenOpen] = useState(false);
  const [values, setValues] = useState<ProductFormValues>(emptyProductForm);
  const [errors, setErrors] = useState<ProductFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  if (open && !seenOpen) {
    setSeenOpen(true);
    setValues(emptyProductForm);
    setErrors({});
    setFormError(null);
  } else if (!open && seenOpen) {
    setSeenOpen(false);
  }

  function requestClose() {
    if (pending) {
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
    const result = validateProductForm(values);

    if (!result.ok) {
      setErrors(result.errors);
      setFormError(null);
      return;
    }

    setErrors({});

    try {
      await onSubmit(result.payload);
    } catch (error) {
      setFormError(apiErrorMessage(error, "Não foi possível cadastrar o produto."));
    }
  }

  return (
    <AdminDialog
      open={open}
      title="Cadastrar um novo produto"
      titleId="create-product-title"
      closeDisabled={pending}
      onClose={requestClose}
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box sx={{ px: 2.5, py: 3 }}>
          {formError ? (
            <Alert severity="error" variant="outlined" sx={{ borderRadius: 0, mb: 2 }}>
              {formError}
            </Alert>
          ) : null}
          <ProductFormFields
            idPrefix="create-product"
            values={values}
            errors={errors}
            disabled={pending}
            labels={labels}
            autoFocusName={open}
            onChange={handleChange}
            onPriceBlur={handlePriceBlur}
          />
        </Box>
        <Box sx={{ borderTop: `1px solid ${colors.ink}`, px: 2.5, py: 2 }}>
          <FormActions pending={pending} submitLabel="Cadastrar" pendingLabel="Cadastrando" onCancel={requestClose} />
        </Box>
      </Box>
    </AdminDialog>
  );
}
