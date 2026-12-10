"use client"

import { Box, Stack, Typography } from "@mui/material"

import { colors } from "@/colors"

export default function HeadingProductSection({ total }: { total: number }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", mb: 2 }}
    >
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: 36, md: 56 },
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 0.95,
        }}
      >
        TODOS OS PRODUTOS
      </Typography>

      <Box sx={{ bgcolor: colors.mint, px: 1.5, py: 0.75, width: "fit-content" }}>
        <Typography sx={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>
          {total} PRODUTOS
        </Typography>
      </Box>
    </Stack>
  )
}
