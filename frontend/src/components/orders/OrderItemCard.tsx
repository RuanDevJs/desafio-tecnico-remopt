"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import type { OrderItem } from "@/types/order";

import { formatBRL, formatLineSubtotal, unitsLabel } from "./format";

type OrderItemCardProps = {
  item: OrderItem;
};

export function OrderItemCard({ item }: OrderItemCardProps) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        border: `1px solid ${colors.ink}`,
        p: 2,
      }}
    >
      <Typography
        component="h3"
        sx={{
          fontSize: { xs: 16, sm: 18 },
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
          textTransform: "uppercase",
        }}
      >
        {item.Product.name}
      </Typography>

      <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em" }}>
        Quantidade {unitsLabel(item.quantity).toLowerCase()}
      </Typography>

      <Stack direction="row" spacing={2} sx={{ alignItems: "flex-end", justifyContent: "space-between" }}>
        <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em" }}>
          Preço unitário {formatBRL(item.unitPrice)}
        </Typography>
        <Box sx={{ textAlign: "right" }}>
          <Typography sx={{ color: "text.secondary", fontSize: 10, fontWeight: 800, letterSpacing: "0.12em" }}>
            SUBTOTAL
          </Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.03em" }}>
            {formatLineSubtotal(item.unitPrice, item.quantity)}
          </Typography>
        </Box>
      </Stack>
    </Stack>
  );
}
