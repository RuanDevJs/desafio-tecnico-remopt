"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import type { ChartBar } from "@/components/admin/sales";

type VerticalBarsProps = {
  items: ChartBar[];
  emptyMessage: string;
};

export default function VerticalBars({ items, emptyMessage }: VerticalBarsProps) {
  if (items.length === 0) {
    return <Typography sx={{ color: "text.secondary", py: 3 }}>{emptyMessage}</Typography>;
  }

  const max = Math.max(...items.map((item) => item.value));

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          gap: 1.5,
          height: 260,
          overflowX: "auto",
          pb: 0.5,
        }}
      >
        {items.map((item) => {
          const highlighted = item.value === max && max > 0;
          const barHeight = max === 0 ? 0 : Math.max(8, (item.value / max) * 160);

          return (
            <Stack
              key={item.id}
              sx={{ alignItems: "center", flex: "0 0 84px", height: "100%", justifyContent: "flex-end" }}
            >
              <Typography sx={{ fontSize: 13, fontWeight: 800 }}>{item.displayValue}</Typography>
              <Box
                sx={{
                  bgcolor: highlighted ? colors.mint : colors.ink,
                  border: `1px solid ${colors.ink}`,
                  height: barHeight,
                  mt: 0.75,
                  transition: "height 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  width: 40,
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              />
              <Box sx={{ bgcolor: colors.ink, height: 2, mt: 0, width: "100%" }} />
              <Typography
                title={item.label}
                sx={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                  mt: 1.25,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            </Stack>
          );
        })}
      </Box>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 2 }}>
        <Box sx={{ bgcolor: colors.mint, border: `1px solid ${colors.ink}`, height: 12, width: 12 }} />
        <Typography sx={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.08em" }}>DIA DE MAIOR MOVIMENTO</Typography>
      </Stack>
    </Box>
  );
}
