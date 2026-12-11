"use client";

import { ArrowOutward } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { useOrderDialogStore } from "@/stores/order-dialog-store";
import type { Order } from "@/types/order";

import { formatBRL, formatOrderDate, itemsLabel, padIndex, shortOrderId } from "./format";

type OrderCardProps = {
  order: Order;
  index: number;
  total: number;
};

export function OrderCard({ order, index, total }: OrderCardProps) {
  const { persist } = useOrderDialogStore();
  return (
    <Card
      variant="outlined"
      sx={{
        borderColor: colors.ink,
        borderStyle: "solid",
        borderWidth: "1px",
        height: "100%",
        transition: "0.15s ease-in-out",
        "&:hover": {
          border: `1.5px solid ${colors.ink}`,
          boxShadow: `8px 8px 0 ${colors.ink}`,
          transform: "translate3d(-3px,-3px,0)",
        },
      }}
    >
      <CardActionArea
        onClick={() => persist({ selectedOrder: order, showDialog: true })}
        sx={{ height: "100%", "& .MuiCardActionArea-focusHighlight": { background: "transparent" } }}
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            minHeight: 230,
            p: 2.5,
            "&:last-child": { pb: 2.5 },
          }}
        >
          <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>
              {padIndex(index + 1)} / {padIndex(total)}
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
              {formatOrderDate(order.createdAt)}
            </Typography>
          </Stack>

          <Box sx={{ mt: 3 }}>
            <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
              PEDIDO
            </Typography>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: 22, sm: 24 },
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                mt: 0.5,
              }}
            >
              #{shortOrderId(order.id)}
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                mt: 1,
                overflowWrap: "anywhere",
              }}
            >
              ID {order.id}
            </Typography>
            <Typography
              sx={{ color: "text.secondary", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", mt: 1 }}
            >
              {itemsLabel(order.OrderItems.length)}
            </Typography>
          </Box>

          <Stack
            direction="row"
            sx={{ alignItems: "center", flexWrap: "wrap", gap: 1, justifyContent: "space-between", mt: "auto", pt: 3 }}
          >
            <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>
              {formatBRL(order.total)}
            </Typography>
            <Box
              sx={{
                alignItems: "center",
                border: `1px solid ${colors.ink}`,
                color: colors.ink,
                display: "inline-flex",
                fontSize: 11,
                fontWeight: 800,
                gap: 0.75,
                letterSpacing: "0.08em",
                px: 1.5,
                py: 0.75,
              }}
            >
              VER ITENS
              <ArrowOutward sx={{ fontSize: 16 }} />
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
