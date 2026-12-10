"use client";

import { Add, Close, Remove } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { colors } from "@/colors";
import { useDialogStore } from "@/stores/dialog-store";
import type { Product } from "@/types/product";

export function ProductDialog() {
  const { data, persist } = useDialogStore();
  const product = data?.selectedProduct ?? null;
  const open = Boolean(data?.showDialog);

  function close() {
    persist({
      selectedProduct: product,
      showDialog: false,
    });
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      aria-labelledby="product-dialog-title"
      maxWidth={false}
      slotProps={{
        paper: {
          elevation: 0,
          sx: {
            border: `1px solid ${colors.ink}`,
            boxShadow: "none",
            m: 2,
            maxWidth: 520,
            width: "calc(100% - 32px)",
          },
        },
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          borderBottom: `1px solid ${colors.ink}`,
          justifyContent: "space-between",
          px: 2.5,
          py: 1.75,
        }}
      >
        <Typography sx={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>
          DETALHES DO PRODUTO
        </Typography>
        <IconButton
          aria-label="Fechar"
          onClick={close}
          sx={{
            border: `1px solid ${colors.ink}`,
            borderRadius: 0,
            color: colors.ink,
            height: 36,
            width: 36,
          }}
        >
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Stack>

      {product ? <ProductDialogBody product={product} open={open} /> : null}
    </Dialog>
  );
}

function ProductDialogBody({ product, open }: { product: Product; open: boolean }) {
  const stock = product.stock;
  const inStock = stock > 0;
  const [quantity, setQuantity] = useState(() => (stock > 0 ? 1 : 0));
  const [session, setSession] = useState({ id: product.id, open });

  if (product.id !== session.id || (open && !session.open)) {
    setSession({ id: product.id, open });
    setQuantity(stock > 0 ? 1 : 0);
  } else if (open !== session.open) {
    setSession({ id: product.id, open });
  }

  const visibleQuantity = inStock ? Math.min(Math.max(quantity, 1), stock) : 0;

  function decrease() {
    setQuantity(Math.max(1, visibleQuantity - 1));
  }

  function increase() {
    setQuantity(Math.min(stock, visibleQuantity + 1));
  }

  return (
    <Box sx={{ px: 2.5, py: 3 }}>
      <Typography
        component="h2"
        id="product-dialog-title"
        sx={{
          fontSize: { xs: 28, sm: 32 },
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          textTransform: "uppercase",
        }}
      >
        {product.name}
      </Typography>

      <Typography sx={{ fontSize: { xs: 32, sm: 40 }, fontWeight: 800, letterSpacing: "-0.04em", mt: 2.5 }}>
        {formatPrice(product.price)}
      </Typography>

      <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", mt: 2.5 }}>
        ESTOQUE: {stock} {stock === 1 ? "UNIDADE" : "UNIDADES"}
      </Typography>

      <Box
        sx={{
          // bgcolor: inStock ? colors.mint : "#e4e4e4",
          bgcolor: inStock ? colors.mint : "#f02222da",
          cursor: inStock ? "pointer" : "not-allowed",
          mt: 2.5,
          py: 1.25,
          textAlign: "center",
        }}
      >
        <Typography
          sx={{
            color: inStock ? colors.ink : "#fff",
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.16em",
          }}
        >
          {inStock ? "EM ESTOQUE" : "SEM ESTOQUE :("}
        </Typography>
      </Box>

      <Stack spacing={1.5} sx={{ mt: 3 }}>
        <Typography sx={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.12em" }}>
          QUANTIDADE
        </Typography>

        <Stack direction="row" spacing={2} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              border: `1px solid ${colors.ink}`,
              width: "fit-content",
            }}
          >
            <IconButton
              aria-label="Diminuir quantidade"
              disabled={!inStock || visibleQuantity <= 1}
              onClick={decrease}
              sx={{ borderRadius: 0, color: colors.ink, height: 40, width: 40 }}
            >
              <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ fontSize: 16, fontWeight: 800, minWidth: 36, textAlign: "center" }}>
              {visibleQuantity}
            </Typography>
            <IconButton
              aria-label="Aumentar quantidade"
              disabled={!inStock || visibleQuantity >= stock}
              onClick={increase}
              sx={{ borderRadius: 0, color: colors.ink, height: 40, width: 40 }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Stack>

          <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em" }}>
            {inStock ? `MÁXIMO ${stock} ${stock === 1 ? "UNIDADE" : "UNIDADES"}` : "SEM UNIDADES DISPONÍVEIS"}
          </Typography>
        </Stack>

        <Button
          type="button"
          fullWidth
          variant="outlined"
          disabled={!inStock}
          sx={{
            borderColor: colors.ink,
            color: colors.ink,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.1em",
            py: 1.25,
            "&:hover": {
              bgcolor: colors.mint,
              borderColor: colors.ink,
            },
          }}
        >
          ADICIONAR AO CARRINHO
        </Button>
      </Stack>
    </Box>
  );
}

function formatPrice(price: string) {
  return Number(price).toLocaleString("pt-BR", {
    currency: "BRL",
    style: "currency",
  });
}
