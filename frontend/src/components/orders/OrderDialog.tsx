"use client";

import { Close, ReceiptLong } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Slide from "@mui/material/Slide";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { forwardRef, type ReactElement, type Ref } from "react";

import { colors } from "@/colors";
import { useOrderDialogStore } from "@/stores/order-dialog-store";

import { formatBRL, formatOrderDateTime, shortOrderId } from "./format";
import { OrderItemCard } from "./OrderItemCard";

const SlideUp = forwardRef(function SlideUp(
  props: { children: ReactElement },
  ref: Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export function OrderDialog() {
  const { data, persist } = useOrderDialogStore();
  const order = data?.selectedOrder ?? null;
  const open = Boolean(data?.showDialog);
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });
  const itemCount = order?.OrderItems.length ?? 0;

  function close() {
    persist({
      selectedOrder: order,
      showDialog: false,
    });
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      aria-labelledby="order-dialog-title"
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
            maxWidth: 640,
            overflow: "hidden",
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 32px)" },
          },
        },
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "flex-start",
          borderBottom: `1px solid ${colors.ink}`,
          flexShrink: 0,
          justifyContent: "space-between",
          px: 2.5,
          py: 3,
        }}
      >
        <Box sx={{ minWidth: 0, pr: 2 }}>
          <Typography
            component="h2"
            id="order-dialog-title"
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              fontSize: { xs: 28, sm: 36 },
              fontWeight: 700,
              gap: "12px",
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              textTransform: "uppercase",
            }}
          >
            Pedido #{order ? shortOrderId(order.id) : ""}
            <Box
              sx={{
                alignItems: "center",
                bgcolor: colors.ink,
                borderRadius: "4px",
                display: "flex",
                height: 32,
                justifyContent: "center",
                padding: "3px",
                width: 32,
              }}
            >
              <ReceiptLong fontSize="medium" sx={{ color: "#fff" }} />
            </Box>
          </Typography>
          {order ? (
            <Stack spacing={0.5} sx={{ mt: 1.5 }}>
              <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em" }}>
                {formatOrderDateTime(order.createdAt)}
              </Typography>
              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  overflowWrap: "anywhere",
                }}
              >
                ID {order.id}
              </Typography>
            </Stack>
          ) : null}
        </Box>
        <IconButton
          aria-label="Fechar"
          onClick={close}
          sx={{
            border: `1px solid ${colors.ink}`,
            borderRadius: 0,
            color: colors.ink,
            flexShrink: 0,
            height: 36,
            width: 36,
          }}
        >
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Stack>

      <Box sx={{ flex: 1, minHeight: 0, overflowY: "auto", px: 2.5, py: 2.5 }}>
        {order ? (
          <Stack spacing={1.5}>
            {order.OrderItems.map((item) => (
              <OrderItemCard key={item.id} item={item} />
            ))}
          </Stack>
        ) : null}
      </Box>

      {order ? (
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
              {itemCount}
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ alignItems: "baseline", justifyContent: "space-between" }}>
            <Typography sx={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.12em" }}>
              TOTAL
            </Typography>
            <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.04em" }}>
              {formatBRL(order.total)}
            </Typography>
          </Stack>
          <Button
            type="button"
            fullWidth
            onClick={close}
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
            }}
          >
            Fechar
          </Button>
        </Stack>
      ) : null}
    </Dialog>
  );
}
