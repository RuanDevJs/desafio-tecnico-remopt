"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import type { ChartBar } from "@/components/admin/sales";

type HorizontalBarsProps = {
  items: ChartBar[];
  emptyMessage: string;
};

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function HorizontalBars({ items, emptyMessage }: HorizontalBarsProps) {
  if (items.length === 0) {
    return (
      <Typography sx={{ color: "text.secondary", py: 3 }}>{emptyMessage}</Typography>
    );
  }

  const max = Math.max(...items.map((item) => item.value));

  return (
    <Stack spacing={1.75}>
      {items.map((item, index) => {
        const highlighted = item.value === max && max > 0;
        const percent = max === 0 ? 0 : (item.value / max) * 100;

        return (
          <Box
            key={item.id}
            sx={{
              px: 1,
              py: 1,
              mx: -1,
              transition: "background-color 0.15s ease",
              "&:hover": { bgcolor: "rgba(168, 231, 204, 0.35)" },
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "baseline", mb: 0.75 }}>
              <Typography sx={{ color: "text.secondary", flexShrink: 0, fontSize: 12, fontWeight: 700, width: 24 }}>
                {pad(index + 1)}
              </Typography>
              <Typography
                title={item.label}
                sx={{
                  flex: 1,
                  fontSize: 13,
                  fontWeight: 800,
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
              <Typography sx={{ flexShrink: 0, fontSize: 13, fontWeight: 800 }}>{item.displayValue}</Typography>
            </Stack>
            <Box sx={{ bgcolor: "#e7e4dc", border: `1px solid ${colors.ink}`, height: 16 }}>
              <Box
                sx={{
                  bgcolor: highlighted ? colors.mint : colors.ink,
                  height: "100%",
                  minWidth: item.value > 0 ? 6 : 0,
                  transition: "width 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  width: `${percent}%`,
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              />
            </Box>
          </Box>
        );
      })}
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", pt: 0.5 }}>
        <Box sx={{ bgcolor: colors.mint, border: `1px solid ${colors.ink}`, height: 12, width: 12 }} />
        <Typography sx={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.08em" }}>MAIOR DESEMPENHO</Typography>
      </Stack>
    </Stack>
  );
}
