"use client";

import { Close, ShoppingCart } from "@mui/icons-material";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Slide from "@mui/material/Slide";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { forwardRef, type ReactElement, type Ref, useState } from "react";

import { colors } from "@/colors";
import useOrder from "@/hooks/useOrder";
import useProducts from "@/hooks/useProducts";
import { useShoppingCartStore } from "@/stores/shopping-cart-store";
import type { FindAllProductsResponse } from "@/types/product";

import { formatCents, summarizeCart } from "./cart-math";
import { CartItemCard } from "./CartItemCard";

const SlideUp = forwardRef(function SlideUp(
  props: { children: ReactElement },
  ref: Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

type ShoppingCartDialogProps = {
  open: boolean;
  onClose: () => void;
};

export function ShoppingCartDialog({ open, onClose }: ShoppingCartDialogProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const items = useShoppingCartStore((state) => state.data);
  const persist = useShoppingCartStore((state) => state.persist);
  const remove = useShoppingCartStore((state) => state.remove);
  const clear = useShoppingCartStore((state) => state.clear);
  const { data } = useProducts();
  const queryClient = useQueryClient();
  const [feedback, setFeedback] = useState<OrderFeedback | null>(null);
  const catalog = queryClient.getQueryData<FindAllProductsResponse>(["find-all-products", null]);
  const { lines, totalCents, totalItems } = summarizeCart(items, catalog?.data ?? data?.data ?? []);
  const isEmpty = lines.length === 0;
  const { createOrderMutation } = useOrder();
  const isSubmitting = createOrderMutation.isPending;

  async function handleCheckout() {
    try {
      await createOrderMutation.mutateAsync({
        data: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
      });
    } catch (error) {
      setFeedback({ severity: "error", message: orderErrorMessage(error) });
      return;
    }

    clear();
    onClose();
    setFeedback({ severity: "success", message: "Pedido criado com sucesso." });
    void queryClient.invalidateQueries({ queryKey: ["find-all-products"] });
    void queryClient.invalidateQueries({ queryKey: ["find-all-orders"] });
  }

  return (
    <>
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="shopping-cart-title"
      slots={{ transition: SlideUp }}
      transitionDuration={reduceMotion ? 0 : 320}
      maxWidth={false}
      slotProps={{
        paper: {
          elevation: 0,
          sx: {
            border: `1px solid ${colors.ink}`,
            boxShadow: "none",
            display: "flex",
            flexDirection: "column",
            m: { xs: 1.5, sm: 2 },
            maxHeight: { xs: "calc(100% - 24px)", sm: "min(760px, calc(100% - 64px))" },
            maxWidth: 560,
            overflow: "hidden",
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 32px)" },
          },
        },
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
          borderBottom: `1px solid ${colors.ink}`,
          flexShrink: 0,
          justifyContent: "space-between",
          px: 2.5,
          py: 4,
        }}
      >
        <Typography
          component="h2"
          id="shopping-cart-title"
          sx={{
            fontSize: { xs: 32, sm: 40 },
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}
        >
          Meu Carrinho
          <Box sx={{
            width: "32px",
            height: "32px",
            padding: "3px",
            background: colors.ink, display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            borderRadius: "4px"
          }}>
            <ShoppingCart fontSize="medium" sx={{ color: "#fff" }} />
          </Box>
        </Typography>
        <IconButton
          aria-label="Fechar"
          onClick={onClose}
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

      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", px: 2.5, py: 2.5 }}>
        {isEmpty ? (
          <Stack spacing={2} sx={{ alignItems: "flex-start", py: { xs: 4, sm: 6 } }}>
            <ShoppingCart sx={{ fontSize: 36 }} />
            <Typography sx={{ fontSize: { xs: 22, sm: 26 }, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Seu carrinho está vazio.
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 14, maxWidth: 360 }}>
              Os produtos que você adicionar aparecem aqui, com quantidade, preço e subtotal.
            </Typography>
            <Button
              type="button"
              variant="outlined"
              onClick={onClose}
              sx={{
                borderColor: colors.ink,
                color: colors.ink,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.08em",
                px: 2,
                py: 1,
              }}
            >
              Continuar comprando
            </Button>
          </Stack>
        ) : (
          <Stack spacing={1.5}>
            {lines.map((line) => (
              <CartItemCard
                key={line.id}
                line={line}
                onQuantityChange={(id, quantity) => persist({ id, quantity })}
                onRemove={remove}
              />
            ))}
          </Stack>
        )}
      </Box>

      {isEmpty ? null : (
        <Stack
          spacing={1.5}
          sx={{
            borderTop: `1px solid ${colors.ink}`,
            flexShrink: 0,
            px: 2.5,
            py: 2,
          }}
        >
          <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between" }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.12em" }}>
              ITENS
            </Typography>
            <Typography sx={{ fontSize: 16, fontWeight: 800 }}>
              {totalItems}
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between" }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.12em" }}>
              TOTAL
            </Typography>
            <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em" }}>
              {formatCents(totalCents)}
            </Typography>
          </Stack>
          <Button
            type="button"
            fullWidth
            disabled={isSubmitting}
            onClick={() => void handleCheckout()}
            startIcon={isSubmitting ? <CircularProgress color="inherit" size={16} /> : undefined}
            sx={{
              bgcolor: colors.ink,
              borderRadius: "6px",
              color: "#fff",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              py: 1.4,
              "&:hover": {
                bgcolor: "#2a2a2a",
              },
              "&:active": {
                transform: "translateY(1px)",
              },
              "&.Mui-disabled": {
                bgcolor: colors.ink,
                color: "#fff",
                opacity: 0.7,
              },
            }}
          >
            {isSubmitting ? "Finalizando" : "Concluir Compra"}
          </Button>
        </Stack>
      )}
    </Dialog>

    <Snackbar
      open={feedback !== null}
      autoHideDuration={4500}
      onClose={(_, reason) => {
        if (reason === "clickaway") {
          return;
        }

        setFeedback(null);
      }}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      sx={{ top: { xs: 16, sm: 84 } }}
    >
      <Alert
        severity={feedback?.severity ?? "success"}
        variant="filled"
        onClose={() => setFeedback(null)}
        sx={{ fontWeight: 700 }}
      >
        {feedback?.message}
      </Alert>
    </Snackbar>
    </>
  );
}

type OrderFeedback = {
  severity: "success" | "error";
  message: string;
};

function orderErrorMessage(error: unknown) {
  if (axios.isAxiosError<{ message?: unknown }>(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string" && message.length > 0) {
      return message;
    }
  }

  return "Não foi possível concluir a compra.";
}
