"use client";

import { Close } from "@mui/icons-material";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { useDialogStore } from "@/stores/dialog-store";
import { useShoppingCartStore } from "@/stores/shopping-cart-store";

import Body from "./Body";

export function ProductDialog() {
  const { data, persist } = useDialogStore();
  const { data: shoppingCart } = useShoppingCartStore();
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

      {product ? <Body product={product} open={open} close={close} /> : null}
    </Dialog>
  );
}