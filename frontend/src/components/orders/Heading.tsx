"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";

type OrdersHeadingProps = {
  total: number;
};

export default function OrdersHeading({ total }: OrdersHeadingProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ alignItems: { sm: "flex-end" }, justifyContent: "space-between", mb: 2 }}
    >
      <Box>
        <Typography
          sx={{
            color: "text.secondary",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.16em",
            mb: 1.5,
          }}
        >
          REMOPT / PEDIDOS
        </Typography>
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 40, md: 56 },
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            textTransform: "uppercase",
          }}
        >
          MEUS PEDIDOS
        </Typography>
      </Box>

      {total > 0 ? (
        <Box sx={{ bgcolor: colors.mint, px: 1.5, py: 0.75, width: "fit-content" }}>
          <Typography sx={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>
            {total} {total === 1 ? "PEDIDO" : "PEDIDOS"}
          </Typography>
        </Box>
      ) : null}
    </Stack>
  );
}
