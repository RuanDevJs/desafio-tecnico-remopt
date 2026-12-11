"use client";

import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { type SubmitEvent, useState } from "react";

import { colors } from "@/colors";
import AdminDialog from "@/components/admin/AdminDialog";
import { apiErrorMessage } from "@/components/admin/api-error";
import FormActions from "@/components/admin/FormActions";
import { formatBRL } from "@/components/orders/format";
import type { Product } from "@/types/product";

type DeleteProductDialogProps = {
  open: boolean;
  product: Product | null;
  pending: boolean;
  onClose: () => void;
  onConfirm: () => Promise<unknown>;
};

export default function DeleteProductDialog({ open, product, pending, onClose, onConfirm }: DeleteProductDialogProps) {
  const [seenOpen, setSeenOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (open && !seenOpen) {
    setSeenOpen(true);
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

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    void confirm();
  }

  async function confirm() {
    setFormError(null);

    try {
      await onConfirm();
    } catch (error) {
      setFormError(apiErrorMessage(error, "Não foi possível apagar o produto."));
    }
  }

  const inStock = (product?.stock ?? 0) > 0;
  const statusColor = inStock ? colors.stock : colors.muted;

  return (
    <AdminDialog
      open={open}
      title="APAGAR PRODUTO"
      titleId="delete-product-title"
      closeDisabled={pending}
      onClose={requestClose}
      zIndex={1500}
    >
      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box sx={{ px: 2.5, py: 3 }}>
          {formError ? (
            <Alert severity="error" variant="outlined" sx={{ borderRadius: 0, mb: 2 }}>
              {formError}
            </Alert>
          ) : null}
          <Typography sx={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45, overflowWrap: "anywhere" }}>
            Tem certeza que deseja apagar {product?.name ?? "este produto"}?
          </Typography>
          {product ? (
            <Box sx={{ border: `1px solid ${colors.ink}`, mt: 2.5, p: 2 }}>
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
                  PRODUTO
                </Typography>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                  <Box sx={{ bgcolor: statusColor, height: 8, width: 8 }} />
                  <Typography sx={{ color: statusColor, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
                    {inStock ? "EM ESTOQUE" : "ESGOTADO"}
                  </Typography>
                </Stack>
              </Stack>

              <Typography
                component="h3"
                sx={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                  mt: 2,
                  overflowWrap: "anywhere",
                  textTransform: "uppercase",
                }}
              >
                {product.name}
              </Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em", mt: 1.5 }}>
                {formatBRL(product.price)}
              </Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", mt: 1 }}>
                {unitsLabel(product.stock)}
              </Typography>

              <Stack spacing={1.75} sx={{ borderTop: `1px solid ${colors.ink}`, mt: 2.5, pt: 2 }}>
                <ProductFact label="Criado em" value={formatCreatedDay(product.createdAt)} />
                <ProductFact label="Última modificação" value={formatModifiedAt(product.updatedAt)} />
              </Stack>
            </Box>
          ) : null}
        </Box>
        <Box sx={{ borderTop: `1px solid ${colors.ink}`, px: 2.5, py: 2 }}>
          <FormActions pending={pending} submitLabel="Apagar" pendingLabel="Apagando" onCancel={requestClose} />
        </Box>
      </Box>
    </AdminDialog>
  );
}

function ProductFact({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: 15, fontWeight: 700, mt: 0.5 }}>{value}</Typography>
    </Box>
  );
}

function unitsLabel(stock: number) {
  if (stock === 1) {
    return "1 UNIDADE DISPONÍVEL";
  }

  return `${stock} UNIDADES DISPONÍVEIS`;
}

function formatCreatedDay(iso: string | undefined) {
  const date = parseDate(iso);

  if (!date) {
    return "Não informado";
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatModifiedAt(iso: string | undefined) {
  const date = parseDate(iso);

  if (!date) {
    return "Não informado";
  }

  const day = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
  const time = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);

  return `${day} às ${time}`;
}

function parseDate(iso: string | undefined) {
  if (!iso) {
    return null;
  }

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}
